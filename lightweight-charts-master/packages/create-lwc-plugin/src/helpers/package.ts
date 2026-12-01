// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
function pkgFromUserAgent(userAgent: string | undefined) {
	if (!userAgent) return undefined;
	const pkgSpec = userAgent.split(' ')[0];
	const pkgSpecArr = pkgSpec.split('/');
	return {
		name: pkgSpecArr[0],
		version: pkgSpecArr[1],
	};
}

export function getPkgManagerName() {
	const pkgInfo = pkgFromUserAgent(process.env.npm_config_user_agent);
	return pkgInfo ? pkgInfo.name : 'npm';
}
