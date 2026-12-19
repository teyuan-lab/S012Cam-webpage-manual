// Run from the repository root with Playwright and Chrome installed.
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
 const page=await browser.newPage();
 await page.goto(pathToFileURL(path.resolve('assets/clip-en.html')).href);
 await page.evaluate(jpg=>{window.screenJPEG=jpg},fs.readFileSync('assets/s012cam-camera-20261122.jpg','base64'));
 await page.addScriptTag({path:'tools/clip_figures.js'});
 const figures=['s012cam-dial-guide','s012cam-rotator-positions','s012cam-polarizer-pads','s012cam-polarizer-fit','clip-operation'];
 for (const name of process.argv.length>2 ? process.argv.slice(2) : figures){
   const png=await page.evaluate(name=>window.illustrate(name),name);
   fs.writeFileSync('assets/'+name+'.png',Buffer.from(png.split(',')[1],'base64'));
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
