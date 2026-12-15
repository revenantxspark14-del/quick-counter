// Use one fixed signing key for every CI build so new APKs install OVER the old app (no uninstall, no data loss).
const fs=require('fs'),os=require('os'),path=require('path');
const src=path.join(__dirname,'..','signing','debug.keystore');
if(process.env.CI&&fs.existsSync(src)){const d=path.join(os.homedir(),'.android');fs.mkdirSync(d,{recursive:true});fs.copyFileSync(src,path.join(d,'debug.keystore'));console.log('Using fixed signing key')}
