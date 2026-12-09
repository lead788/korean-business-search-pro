'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	searchBusinessPro: { path: "/rest/biz_search_pro", method: "POST" },
	getBusinessStats: { path: "/rest/biz_search_stats", method: "POST" },
	searchFinanceCompanies: { path: "/rest/biz_search_finance", method: "POST" },
	searchVentureCompanies: { path: "/rest/biz_search_venture", method: "POST" },
	searchProcurementCompanies: { path: "/rest/biz_search_procurement", method: "POST" },
};

/** 사업자 통합 검색 */
function searchBusinessPro(input, options) {
	return request(OPS.searchBusinessPro, input, options);
}

/** 사업자 통계·시장 분석 */
function getBusinessStats(input, options) {
	return request(OPS.getBusinessStats, input, options);
}

/** 기업 재무·상장사 검색 */
function searchFinanceCompanies(input, options) {
	return request(OPS.searchFinanceCompanies, input, options);
}

/** 벤처기업·투자유치 기업 검색 */
function searchVentureCompanies(input, options) {
	return request(OPS.searchVentureCompanies, input, options);
}

/** 공공 입찰 참여 기업 검색 */
function searchProcurementCompanies(input, options) {
	return request(OPS.searchProcurementCompanies, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		searchBusinessPro: bind(searchBusinessPro),
		getBusinessStats: bind(getBusinessStats),
		searchFinanceCompanies: bind(searchFinanceCompanies),
		searchVentureCompanies: bind(searchVentureCompanies),
		searchProcurementCompanies: bind(searchProcurementCompanies),
	};
}

module.exports = searchBusinessPro;
module.exports.default = searchBusinessPro;
Object.assign(module.exports, { searchBusinessPro, getBusinessStats, searchFinanceCompanies, searchVentureCompanies, searchProcurementCompanies, createClient, ApickError });
