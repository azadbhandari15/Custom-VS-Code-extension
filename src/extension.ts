import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';
import * as cp from 'child_process';

export function activate(context: vscode.ExtensionContext) {
  console.log('✅ Terminal Error Sound activated');

  const soundFilePath = context.asAbsolutePath(path.join('media', 'laadle-sound.wav'));

  context.subscriptions.push(
    vscode.window.onDidEndTerminalShellExecution((event) => {
      console.log(`🎯 Command finished. Exit code: ${event.exitCode}`);

      const config = vscode.workspace.getConfiguration('terminalErrorSound');
      if (!config.get<boolean>('enabled', true)) return;

      if (event.exitCode !== undefined && event.exitCode !== 0) {
        console.log('🔊 Playing error sound...');
        playSound(soundFilePath);
      }
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand('terminalErrorSound.testSound', () => {
      playSound(soundFilePath);
      vscode.window.showInformationMessage('🔊 Test sound triggered!');
    })
  );
}

function playSound(soundFilePath: string) {
  if (!fs.existsSync(soundFilePath)) {
    vscode.window.showWarningMessage(`Sound file missing: ${soundFilePath}`);
    return;
  }

  const escaped = soundFilePath.replace(/'/g, "''");
  const cmd = `powershell.exe -NoProfile -WindowStyle Hidden -Command "(New-Object System.Media.SoundPlayer '${escaped}').PlaySync()"`;

  cp.exec(`start "" /b ${cmd}`, { windowsHide: true }, (err) => {
    if (err) console.error('❌ Sound error:', err.message);
  });
}

export function deactivate() {}