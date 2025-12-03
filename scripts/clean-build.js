const fs = require('fs');
const path = require('path');

const DIST_DIR = path.join(process.cwd(), 'dist');

function removeDir(targetPath) {
	if (!fs.existsSync(targetPath)) {
		return;
	}

	fs.rmSync(targetPath, { recursive: true, force: true, maxRetries: 3 });
	console.log(`✓ Đã xóa ${path.relative(process.cwd(), targetPath)}.`);
}

function cleanBuildArtifacts() {
	console.log('🔄 Đang dọn dẹp thư mục build...');
	removeDir(DIST_DIR);
	console.log('✅ Hoàn tất dọn dẹp.');
}

cleanBuildArtifacts();

