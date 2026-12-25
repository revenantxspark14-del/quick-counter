// Sign every build with the same key (signing/debug.keystore) so a new APK installs OVER the old app.
// Runs after Capacitor copies the web files: points the Android project straight at the repo key.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),key=path.join(root,'signing','debug.keystore'),gradle=path.join(root,'android','app','build.gradle'),mark='// fixed-signing-key';
if(!fs.existsSync(key))throw new Error('signing/debug.keystore is missing');
if(fs.existsSync(gradle)&&!fs.readFileSync(gradle,'utf8').includes(mark)){
 fs.appendFileSync(gradle,`
${mark}
android {
    signingConfigs {
        debug {
            storeFile file(${JSON.stringify(key)})
            storePassword 'android'
            keyAlias 'androiddebugkey'
            keyPassword 'android'
        }
    }
}
`);
 console.log('Using fixed signing key');
}
