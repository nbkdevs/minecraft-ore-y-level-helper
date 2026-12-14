'use strict';
const vscode = require('vscode');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// "1200 64 -800", "1200, -800" or "X: 1200 Y: 64 Z: -800" -> {x, y, z} (y may be null)
function parseCoords(text) {
  const nums = (String(text).match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  if (nums.length === 3) return { x: nums[0], y: nums[1], z: nums[2] };
  if (nums.length === 2) return { x: nums[0], y: null, z: nums[1] };
  return null;
}
function convert(c, dir) {
  const f = dir === 'toNether' ? (v) => Math.floor(v / 8) : (v) => v * 8;
  return { x: f(c.x), y: c.y, z: f(c.z) };
}
function fmt(c) { return c.y === null ? c.x + ' ' + c.z : c.x + ' ' + c.y + ' ' + c.z; }

function html(webview, ctx) {
  const nonce = crypto.randomBytes(16).toString('base64');
  let h = fs.readFileSync(path.join(ctx.extensionPath, 'media', 'helper.html'), 'utf8');
  const csp = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src ' + webview.cspSource + ' \'unsafe-inline\'; script-src \'nonce-' + nonce + '\';">';
  const bridge = '<script nonce="' + nonce + '">(function(){const api=acquireVsCodeApi();try{Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:function(t){api.postMessage({type:"copy",text:t});return Promise.resolve();}}});}catch(e){}})();<\/script>';
  h = h.replace('<head>', '<head>' + csp).replace('<script>', bridge + '<script nonce="' + nonce + '">');
  return h;
}

function wire(webview, ctx) {
  webview.options = { enableScripts: true, localResourceRoots: [vscode.Uri.file(path.join(ctx.extensionPath, 'media'))] };
  webview.html = html(webview, ctx);
  webview.onDidReceiveMessage(async (m) => {
    if (m && m.type === 'copy' && typeof m.text === 'string') {
      await vscode.env.clipboard.writeText(m.text);
      vscode.window.setStatusBarMessage('Copied to clipboard', 2500);
    }
  });
}

async function convertSelection() {
  const ed = vscode.window.activeTextEditor;
  const sel = ed && !ed.selection.isEmpty ? ed.document.getText(ed.selection) : '';
  const input = sel || await vscode.window.showInputBox({ prompt: 'Coordinates to convert, e.g. 1200 64 -800 (X Y Z) or 1200 -800 (X Z)' });
  if (!input) return;
  const c = parseCoords(input);
  if (!c) { vscode.window.showWarningMessage('Could not find 2 or 3 numbers in "' + input.slice(0, 40) + '".'); return; }
  const pick = await vscode.window.showQuickPick([
    { label: 'Overworld \u2192 Nether (\u00f7 8)', dir: 'toNether' },
    { label: 'Nether \u2192 Overworld (\u00d7 8)', dir: 'toOverworld' }
  ], { placeHolder: 'Which dimension are these coordinates in?' });
  if (!pick) return;
  const out = convert(c, pick.dir);
  await vscode.env.clipboard.writeText(fmt(out));
  vscode.window.showInformationMessage(fmt(c) + '  \u2192  ' + fmt(out) + '  (copied to clipboard)');
}

function activate(ctx) {
  ctx.subscriptions.push(vscode.window.registerWebviewViewProvider('oreHelper.view', {
    resolveWebviewView(view) { wire(view.webview, ctx); }
  }, { webviewOptions: { retainContextWhenHidden: true } }));
  ctx.subscriptions.push(vscode.commands.registerCommand('oreHelper.open', () => {
    const panel = vscode.window.createWebviewPanel('oreHelper.panel', 'Ore & Nether Helper', vscode.ViewColumn.Active, { enableScripts: true, retainContextWhenHidden: true });
    panel.iconPath = vscode.Uri.file(path.join(ctx.extensionPath, 'media', 'icon.png'));
    wire(panel.webview, ctx);
  }));
  ctx.subscriptions.push(vscode.commands.registerCommand('oreHelper.convertSelection', convertSelection));
}
function deactivate() {}
module.exports = { activate, deactivate, _html: html, _parseCoords: parseCoords, _convert: convert };
