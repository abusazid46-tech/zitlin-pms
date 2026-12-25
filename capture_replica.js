import { execSync } from 'child_process';
import fs from 'fs';

async function capture() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const outDir = 'C:\\Users\\sonow\\.gemini\\antigravity\\brain\\5956166e-ba6a-4a5c-93bf-9f5851c4f22e\\replica_screenshots';
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const shotPath = `${outDir}\\replica_timeline.png`;
  const cmd = `"${edgePath}" --headless=new --screenshot="${shotPath}" --window-size=1440,900 http://localhost:3000/`;
  execSync(cmd, { stdio: 'inherit' });
  console.log('Saved replica screenshot to:', shotPath);
}

capture().catch(console.error);
