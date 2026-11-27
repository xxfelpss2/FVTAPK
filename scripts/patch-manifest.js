const fs = require('fs');
const path = require('path');

const manifestPath = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'AndroidManifest.xml');

if (!fs.existsSync(manifestPath)) {
    console.error('AndroidManifest.xml não encontrado em:', manifestPath);
    process.exit(1);
}

let xml = fs.readFileSync(manifestPath, 'utf8');

if (!xml.includes('android:usesCleartextTraffic="true"')) {
    xml = xml.replace('<application', '<application\n        android:usesCleartextTraffic="true"');
    console.log('Adicionado android:usesCleartextTraffic="true" ao AndroidManifest.xml');
}

if (!xml.includes('android.permission.INTERNET')) {
    xml = xml.replace(
        '<application',
        '<uses-permission android:name="android.permission.INTERNET" />\n    <application'
    );
    console.log('Adicionada permissão INTERNET ao AndroidManifest.xml');
}

fs.writeFileSync(manifestPath, xml, 'utf8');
console.log('AndroidManifest.xml configurado com sucesso!');
