const http = require('http');

console.log('🔍 Checking Personal Finance App Status...\n');

// Check Frontend
function checkFrontend() {
    return new Promise((resolve) => {
        const req = http.get('http://localhost:3000', (res) => {
            if (res.statusCode === 200) {
                console.log('✅ Frontend Server: Running on http://localhost:3000');
                resolve(true);
            } else {
                console.log('❌ Frontend Server: Not responding properly');
                resolve(false);
            }
        });
        
        req.on('error', () => {
            console.log('❌ Frontend Server: Not running');
            resolve(false);
        });
        
        req.setTimeout(3000, () => {
            console.log('❌ Frontend Server: Timeout');
            resolve(false);
        });
    });
}

// Check Backend
function checkBackend() {
    return new Promise((resolve) => {
        const req = http.get('http://localhost:8080/api/auth/login', (res) => {
            console.log('✅ Backend Server: Running on http://localhost:8080');
            resolve(true);
        });
        
        req.on('error', () => {
            console.log('⚠️  Backend Server: Not running (Demo mode will be used)');
            resolve(false);
        });
        
        req.setTimeout(3000, () => {
            console.log('⚠️  Backend Server: Timeout (Demo mode will be used)');
            resolve(false);
        });
    });
}

async function checkStatus() {
    const frontendStatus = await checkFrontend();
    const backendStatus = await checkBackend();
    
    console.log('\n📊 Status Summary:');
    console.log(`Frontend: ${frontendStatus ? '✅ Running' : '❌ Not Running'}`);
    console.log(`Backend: ${backendStatus ? '✅ Running' : '⚠️  Demo Mode'}`);
    
    if (frontendStatus) {
        console.log('\n🚀 Application is ready!');
        console.log('🌐 Open your browser and go to: http://localhost:3000');
        console.log('\n📝 Demo Instructions:');
        console.log('1. Click "Register" or "Login"');
        console.log('2. Enter any username/password (demo mode)');
        console.log('3. Explore the dashboard features');
        console.log('4. Try the dynamic color themes (palette icon)');
        console.log('5. Add transactions and budget categories');
    } else {
        console.log('\n❌ Please start the frontend server:');
        console.log('   node serve.js');
    }
}

checkStatus();
