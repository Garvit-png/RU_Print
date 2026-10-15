import { NextRequest, NextResponse } from 'next/server';
import { verify } from 'jsonwebtoken';

// Fetch current MessMenu.tsx from GitHub
async function getFileFromGitHub() {
  const res = await fetch(
    `https://api.github.com/repos/${process.env.GITHUB_REPO}/contents/frontend/src/components/MessMenu.tsx`,
    {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        Accept: 'application/vnd.github.v3+json',
      },
    }
  );
  if (!res.ok) throw new Error(`GitHub fetch failed: ${res.status}`);
  const data = await res.json();
  return {
    content: Buffer.from(data.content, 'base64').toString('utf-8'),
    sha: data.sha,
  };
}

// Push updated file to GitHub
async function pushFileToGitHub(content: string, sha: string, commitMessage: string) {
  const res = await fetch(
    `https://api.github.com/repos/${process.env.GITHUB_REPO}/contents/frontend/src/components/MessMenu.tsx`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        Accept: 'application/vnd.github.v3+json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: commitMessage,
        content: Buffer.from(content, 'utf-8').toString('base64'),
        sha,
      }),
    }
  );
  if (!res.ok) {
    const err = await res.json();
    throw new Error(`GitHub push failed: ${JSON.stringify(err)}`);
  }
  return await res.json();
}

// Replace menu items for a specific day+meal in the file content
function updateMenuInFile(fileContent: string, day: string, meal: string, items: string[]): string {
  // Build the new items array string
  const itemsStr = items.map(item => `      "${item}"`).join(',\n');
  
  // Regex to find and replace the specific day+meal block
  // Matches from the meal key to the closing bracket
  const mealRegex = new RegExp(
    `("${day}"[\\s\\S]*?"${meal}":\\s*\\[)[\\s\\S]*?(\\s*\\])`,
    'm'
  );

  // Find the day block first
  const dayStart = fileContent.indexOf(`"${day}": {`);
  if (dayStart === -1) return fileContent;

  // Find the meal within the day block
  const dayBlock = fileContent.substring(dayStart);
  const mealPattern = new RegExp(`"${meal}":\\s*\\[([\\s\\S]*?)\\]`, 'm');
  const mealMatch = dayBlock.match(mealPattern);
  if (!mealMatch) return fileContent;

  const oldMealBlock = mealMatch[0];
  const newMealBlock = `"${meal}": [\n${itemsStr}\n    ]`;

  return fileContent.replace(oldMealBlock, newMealBlock);
}

export async function POST(request: NextRequest) {
  try {
    const { token, day, meal, items } = await request.json();

    // Verify JWT token
    const SECRET_KEY = process.env.ADMIN_SECRET_KEY!;
    try {
      verify(token, SECRET_KEY);
    } catch {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    if (!process.env.GITHUB_TOKEN || !process.env.GITHUB_REPO) {
      return NextResponse.json(
        { success: false, message: 'GitHub not configured' },
        { status: 500 }
      );
    }

    // Get current file from GitHub
    const { content, sha } = await getFileFromGitHub();

    // Update the menu in file content
    const updatedContent = updateMenuInFile(content, day, meal, items);

    if (updatedContent === content) {
      return NextResponse.json(
        { success: false, message: 'Could not find menu section to update' },
        { status: 400 }
      );
    }

    // Push to GitHub
    await pushFileToGitHub(
      updatedContent,
      sha,
      `admin: update ${day} ${meal} menu`
    );

    return NextResponse.json({
      success: true,
      message: `${day} ${meal} updated and pushed to GitHub!`,
    });
  } catch (error: any) {
    console.error('Menu update error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const day = searchParams.get('day');
    const meal = searchParams.get('meal');

    if (!day || !meal) {
      return NextResponse.json({ success: false, message: 'Missing params' }, { status: 400 });
    }

    // Get current file from GitHub and extract menu
    const { content } = await getFileFromGitHub();

    // Find the day block
    const dayStart = content.indexOf(`"${day}": {`);
    if (dayStart === -1) {
      return NextResponse.json({ success: true, items: [] });
    }

    const dayBlock = content.substring(dayStart);
    const mealPattern = new RegExp(`"${meal}":\\s*\\[([\\s\\S]*?)\\]`, 'm');
    const mealMatch = dayBlock.match(mealPattern);

    if (!mealMatch) {
      return NextResponse.json({ success: true, items: [] });
    }

    // Parse items from the matched block
    const itemsStr = mealMatch[1];
    const items = itemsStr
      .split('\n')
      .map(line => line.trim().replace(/^"|",?$|"$/g, '').trim())
      .filter(line => line.length > 0);

    return NextResponse.json({ success: true, items });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
