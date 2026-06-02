"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const child_process_1 = require("child_process");
class TsumBot {
    constructor() {
        console.log("【今度こそ！】ツムツム自動化ボットが起動しました！");
    }
    // 新しいシンプルなクリック関数
    click(x, y) {
        console.log(`座標 (${x}, ${y}) をクリックします...`);
        try {
            // 最も単純な、マウス位置の移動と左クリックの命令
            const psCommand = `Add-Type -AssemblyName System.Windows.Forms; [System.Windows.Forms.Cursor]::Position = '${x},${y}'; (New-Object -ComObject Wscript.Shell).SendKeys('{LEFTCLICK}')`;
            (0, child_process_1.execSync)(`powershell -Command "${psCommand}"`);
        }
        catch (e) {
            console.error("クリック操作に失敗しました。詳細エラーは以下です：");
            // 文字化けを防いでエラーメッセージを表示する工夫
            if (e instanceof Error) {
                console.error(e.message);
            }
        }
    }
    startBot() {
        // テストとして、画面の座標 (500, 500) をクリックしてみる
        this.click(500, 500);
    }
}
const bot = new TsumBot();
bot.startBot();
