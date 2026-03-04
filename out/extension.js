"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
const cp = __importStar(require("child_process"));
function activate(context) {
    console.log('✅ Terminal Error Sound activated');
    const soundFilePath = context.asAbsolutePath(path.join('media', 'laadle-sound.wav'));
    context.subscriptions.push(vscode.window.onDidEndTerminalShellExecution((event) => {
        console.log(`🎯 Command finished. Exit code: ${event.exitCode}`);
        const config = vscode.workspace.getConfiguration('terminalErrorSound');
        if (!config.get('enabled', true))
            return;
        if (event.exitCode !== undefined && event.exitCode !== 0) {
            console.log('🔊 Playing error sound...');
            playSound(soundFilePath);
        }
    }));
    context.subscriptions.push(vscode.commands.registerCommand('terminalErrorSound.testSound', () => {
        playSound(soundFilePath);
        vscode.window.showInformationMessage('🔊 Test sound triggered!');
    }));
}
function playSound(soundFilePath) {
    if (!fs.existsSync(soundFilePath)) {
        vscode.window.showWarningMessage(`Sound file missing: ${soundFilePath}`);
        return;
    }
    const escaped = soundFilePath.replace(/'/g, "''");
    const cmd = `powershell.exe -NoProfile -WindowStyle Hidden -Command "(New-Object System.Media.SoundPlayer '${escaped}').PlaySync()"`;
    cp.exec(`start "" /b ${cmd}`, { windowsHide: true }, (err) => {
        if (err)
            console.error('❌ Sound error:', err.message);
    });
}
function deactivate() { }
//# sourceMappingURL=extension.js.map