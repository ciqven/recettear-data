var rct_option_profit = true;

function toggleProfit() {
	rct_option_profit = !rct_option_profit;
	
	if (rct_option_profit) {
		$('.data_selln, .data_sellh, .data_selll, .data_sellc, .data_buyn, .data_buyh, .data_buyl, .data_buyc').each(function(index){
				$(this).text($(this).attr("data-rct-profit"));
			});
		$('#toggle_profitrep').attr("src","res/profit.png");
		$(".popup_profitrep").text("Currently showing percentages offering maximum profit, while avoiding haggeling. Click to change percentages to display more customer-friendly prices, leading to increased reputation and merchant XP at the cost of some profit.");
	} else {
		$('.data_selln, .data_sellh, .data_selll, .data_sellc, .data_buyn, .data_buyh, .data_buyl, .data_buyc').each(function(index){
				$(this).text($(this).attr("data-rct-rep"));
			});
		$('#toggle_profitrep').attr("src","res/rep.png");
		$(".popup_profitrep").text("Currently showing percentages close to (Near) Pin prices, leading to increased customer reputation and Merchant XP. Click to change percentages to more profit-oriented ones.");
	}
}

function setCookie(cname, cvalue, exdays) {
    var d = new Date();
    d.setTime(d.getTime() + (exdays*24*60*60*1000));
    var expires = "expires="+d.toUTCString();
    document.cookie = cname + "=" + cvalue + "; " + expires;
} 

function getCookie(cname) {
    var name = cname + "=";
    var ca = document.cookie.split(';');
    for(var i=0; i<ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0)==' ') c = c.substring(1);
        if (c.indexOf(name) == 0) return c.substring(name.length,c.length);
    }
    return "";
}

function sToI(s) {
	var x = parseInt(s);
	if (isNaN(x)) {
		x = 0;
	}
	return x;
}

function setBits(b1,b2,b3,b4,b5,b6,b7,b8) {
	return b1 +
	(b2*2) +
	(b3*4) +
	(b4*8) +
	(b5*16) +
	(b6*32) +
	(b7*64) +
	(b8*128);
}

function getBit(ind, field) {
	if (ind < 1 || ind > 8) {
		return 0;
	}
	
	return (field >> ind) & 1;
}

function getData() {
	data = {
		
		"customers": [
			{
				"name":"Man",
				"image":null,
				"wiki":"https://web.archive.org/web/20220920053801/http://recettear.wikia.com/wiki/Townsfolk",
				"atmos_ld":2,
				"atmos_gp":0,
				"likes":"Medicines, Swords and other such Weapons, Armor, Shields, Helms, Capes, Food.",
				"misc":"Can appear in any atmosphere.",
				"price_profit" : {
					"sell_n":125,
					"sell_h":251,
					"sell_l":55,
					"sell_c":43,
					"buy_n":39,
					"buy_h":98,
					"buy_l":22,
					"buy_c":18
				},
				"price_rep" : {
					"sell_n":105,
					"sell_h":236,
					"sell_l":52,
					"sell_c":42,
					"buy_n":70,
					"buy_h":157,
					"buy_l":35,
					"buy_c":28
				},
				"budget_init":1800,
				"budget_step":59820,
				"rep":sToI(getCookie("rct_rep_man")),
				"repcookie":"rct_rep_man"
			},
			{
				"name":"Woman",
				"image":null,
				"wiki":"https://web.archive.org/web/20220920053801/http://recettear.wikia.com/wiki/Townsfolk",
				"atmos_ld":0,
				"atmos_gp":-4,
				"likes":"Medicines, Clothes, Bracelets, Hats, Necklaces, Shoes, Rings, Treasures, Food.",
				"misc":"Excepting gaudy, any other value near the extremes of the chart makes her appear less.",
				"price_profit" : {
					"sell_n":116,
					"sell_h":233,
					"sell_l":51,
					"sell_c":39,
					"buy_n":48,
					"buy_h":120,
					"buy_l":27,
					"buy_c":22
				},
				"price_rep" : {
					"sell_n":105,
					"sell_h":233,
					"sell_l":51,
					"sell_c":39,
					"buy_n":70,
					"buy_h":157,
					"buy_l":35,
					"buy_c":28
				},
				"budget_init":3600,
				"budget_step":35640,
				"rep":sToI(getCookie("rct_rep_woman")),
				"repcookie":"rct_rep_woman"
			},
			{
				"name":"Old Man",
				"image":null,
				"wiki":"https://web.archive.org/web/20220920053801/http://recettear.wikia.com/wiki/Townsfolk",
				"atmos_ld":0,
				"atmos_gp":6,
				"likes":"Medicines, Hats, Treasures, Food, Weapons, Books, Clothes.",
				"misc":"Extreme dark atmospheres don't stop him from appearing. Likes occult and rare items.",
				"price_profit" : {
					"sell_n":116,
					"sell_h":233,
					"sell_l":51,
					"sell_c":39,
					"buy_n":48,
					"buy_h":120,
					"buy_l":27,
					"buy_c":22
				},
				"price_rep" : {
					"sell_n":105,
					"sell_h":233,
					"sell_l":51,
					"sell_c":39,
					"buy_n":70,
					"buy_h":157,
					"buy_l":35,
					"buy_c":28
				},
				"budget_init":2400,
				"budget_step":119760,
				"rep":sToI(getCookie("rct_rep_oldman")),
				"repcookie":"rct_rep_oldman"
			},
			{
				"name":"Girl",
				"image":null,
				"wiki":"https://web.archive.org/web/20220920053801/http://recettear.wikia.com/wiki/Townsfolk",
				"atmos_ld":-5,
				"atmos_gp":0,
				"likes":"Medicines, Clothes, Bracelets, Hats, Charms, Necklaces, Rings, Books, Food.",
				"misc":"Not very fond of dark places. Loves sweets.",
				"price_profit" : {
					"sell_n":113,
					"sell_h":227,
					"sell_l":50,
					"sell_c":38,
					"buy_n":51,
					"buy_h":128,
					"buy_l":29,
					"buy_c":23
				},
				"price_rep" : {
					"sell_n":105,
					"sell_h":227,
					"sell_l":50,
					"sell_c":38,
					"buy_n":70,
					"buy_h":157,
					"buy_l":35,
					"buy_c":28
				},
				"budget_init":600,
				"budget_step":5940,
				"rep":sToI(getCookie("rct_rep_girl")),
				"repcookie":"rct_rep_girl"
			},
			{
				"name":"Louie",
				"image":"louie.gif",
				"wiki":"https://web.archive.org/web/20220920053801/http://recettear.wikia.com/wiki/Louie",
				"atmos_ld":0,
				"atmos_gp":10,
				"likes":"Shields, Helms, Scarves, Food, Medicines.",
				"misc":"Will never appear if shop is too gaudy, unless there's an order.",
				"price_profit" : {
					"sell_n":117,
					"sell_h":235,
					"sell_l":52,
					"sell_c":40,
					"buy_n":47,
					"buy_h":118,
					"buy_l":26,
					"buy_c":22
				},
				"price_rep" : {
					"sell_n":105,
					"sell_h":235,
					"sell_l":52,
					"sell_c":40,
					"buy_n":70,
					"buy_h":157,
					"buy_l":35,
					"buy_c":28
				},
				"budget_init":1200,
				"budget_step":5880,
				"rep":sToI(getCookie("rct_rep_louie")),
				"repcookie":"rct_rep_louie"
			},
			{
				"name":"Charme",
				"image":"charme.gif",
				"wiki":"https://web.archive.org/web/20220920053801/http://recettear.wikia.com/wiki/Charme",
				"atmos_ld":3,
				"atmos_gp":-4,
				"likes":"Daggers, Charms, Necklaces, Shoes, Rings, Treasures, Medicines.",
				"misc":"May appear under any atmosphere. Rarely appears at the first cycle of the day.",
				"price_profit" : {
					"sell_n":122,
					"sell_h":245,
					"sell_l":54,
					"sell_c":42,
					"buy_n":42,
					"buy_h":105,
					"buy_l":24,
					"buy_c":19
				},
				"price_rep" : {
					"sell_n":105,
					"sell_h":236,
					"sell_l":52,
					"sell_c":42,
					"buy_n":70,
					"buy_h":157,
					"buy_l":35,
					"buy_c":28
				},
				"budget_init":2400,
				"budget_step":35760,
				"rep":sToI(getCookie("rct_rep_charme")),
				"repcookie":"rct_rep_charme"
			},
			{
				"name":"Caillou",
				"image":"caillou.gif",
				"wiki":"https://web.archive.org/web/20220920053801/http://recettear.wikia.com/wiki/Caillou",
				"atmos_ld":6,
				"atmos_gp":6,
				"likes":"Staves, Robes, Charms, Rings, Ingredients, Books, Medicines",
				"misc":"Books and sinister things as showcase items will raise probability of appearance.",
				"price_profit" : {
					"sell_n":131,
					"sell_h":263,
					"sell_l":58,
					"sell_c":45,
					"buy_n":33,
					"buy_h":83,
					"buy_l":19,
					"buy_c":15
				},
				"price_rep" : {
					"sell_n":105,
					"sell_h":236,
					"sell_l":52,
					"sell_c":42,
					"buy_n":70,
					"buy_h":157,
					"buy_l":35,
					"buy_c":28
				},
				"budget_init":3600,
				"budget_step":119640,
				"rep":sToI(getCookie("rct_rep_caillou")),
				"repcookie":"rct_rep_caillou"
			},
			{
				"name":"Tielle",
				"image":"tielle.gif",
				"wiki":"https://web.archive.org/web/20220920053801/http://recettear.wikia.com/wiki/Tielle",
				"atmos_ld":-8,
				"atmos_gp":0,
				"likes":"Medicines, Bows, Clothes, Hats, Rings, Books, Food.",
				"misc":"Sweets in showcase increase chances of appearance.",
				"price_profit" : {
					"sell_n":131,
					"sell_h":263,
					"sell_l":58,
					"sell_c":45,
					"buy_n":33,
					"buy_h":83,
					"buy_l":19,
					"buy_c":15
				},
				"price_rep" : {
					"sell_n":105,
					"sell_h":236,
					"sell_l":52,
					"sell_c":42,
					"buy_n":70,
					"buy_h":157,
					"buy_l":35,
					"buy_c":28
				},
				"budget_init":2400,
				"budget_step":11760,
				"rep":sToI(getCookie("rct_rep_tielle")),
				"repcookie":"rct_rep_tielle"
			},
			{
				"name":"Elan",
				"image":"elan.gif",
				"wiki":"https://web.archive.org/web/20220920053801/http://recettear.wikia.com/wiki/Elan",
				"atmos_ld":-6,
				"atmos_gp":10,
				"likes":"Medicines, Books, Food.",
				"misc":"Sweets and cheap items in showcase will increase odds, will never appear if shop is too gaudy.",
				"price_profit" : {
					"sell_n":131,
					"sell_h":263,
					"sell_l":58,
					"sell_c":45,
					"buy_n":33,
					"buy_h":83,
					"buy_l":19,
					"buy_c":15
				},
				"price_rep" : {
					"sell_n":105,
					"sell_h":236,
					"sell_l":52,
					"sell_c":42,
					"buy_n":70,
					"buy_h":157,
					"buy_l":35,
					"buy_c":28
				},
				"budget_init":1200,
				"budget_step":5880,
				"rep":sToI(getCookie("rct_rep_elan")),
				"repcookie":"rct_rep_elan"
			},
			{
				"name":"Nagi",
				"image":"nagi.gif",
				"wiki":"https://web.archive.org/web/20220920053801/http://recettear.wikia.com/wiki/Nagi",
				"atmos_ld":-4,
				"atmos_gp":-3,
				"likes":"Medicines, Spears, Bracelets, Charms, Books, Food.",
				"misc":"May appear in any atmosphere.",
				"price_profit" : {
					"sell_n":131,
					"sell_h":263,
					"sell_l":58,
					"sell_c":45,
					"buy_n":33,
					"buy_h":83,
					"buy_l":19,
					"buy_c":15
				},
				"price_rep" : {
					"sell_n":105,
					"sell_h":236,
					"sell_l":52,
					"sell_c":42,
					"buy_n":70,
					"buy_h":157,
					"buy_l":35,
					"buy_c":28
				},
				"budget_init":7200,
				"budget_step":35280,
				"rep":sToI(getCookie("rct_rep_nagi")),
				"repcookie":"rct_rep_nagi"
			},
			{
				"name":"Griff",
				"image":"griff.gif",
				"wiki":"https://web.archive.org/web/20220920053801/http://recettear.wikia.com/wiki/Griff",
				"atmos_ld":10,
				"atmos_gp":0,
				"likes":"Medicines, Claws, Bracelets, Capes, Rings, Ingredients, Books.",
				"misc":"Appears only at evening and night cycles.",
				"price_profit" : {
					"sell_n":131,
					"sell_h":263,
					"sell_l":58,
					"sell_c":45,
					"buy_n":33,
					"buy_h":83,
					"buy_l":19,
					"buy_c":15
				},
				"price_rep" : {
					"sell_n":105,
					"sell_h":236,
					"sell_l":52,
					"sell_c":42,
					"buy_n":70,
					"buy_h":157,
					"buy_l":35,
					"buy_c":28
				},
				"budget_init":12000,
				"budget_step":478800,
				"rep":sToI(getCookie("rct_rep_griff")),
				"repcookie":"rct_rep_griff"
			},
			{
				"name":"Arma",
				"image":"arma.gif",
				"wiki":"https://web.archive.org/web/20220920053801/http://recettear.wikia.com/wiki/Arma",
				"atmos_ld":0,
				"atmos_gp":0,
				"likes":"Medicines, Claws, Bracelets, Capes, Rings, Ingredients, Books.",
				"misc":"May appear under any atmosphere.",
				"price_profit" : {
					"sell_n":131,
					"sell_h":263,
					"sell_l":58,
					"sell_c":45,
					"buy_n":33,
					"buy_h":83,
					"buy_l":19,
					"buy_c":15
				},
				"price_rep" : {
					"sell_n":105,
					"sell_h":236,
					"sell_l":52,
					"sell_c":42,
					"buy_n":70,
					"buy_h":157,
					"buy_l":35,
					"buy_c":28
				},
				"budget_init":2400,
				"budget_step":599760,
				"rep":sToI(getCookie("rct_rep_arma")),
				"repcookie":"rct_rep_arma"
			},
			{
				"name":"Guildmaster",
				"image":"guildmaster.gif",
				"wiki":"https://web.archive.org/web/20220920053801/http://recettear.wikia.com/wiki/Guildmaster",
				"atmos_ld":0,
				"atmos_gp":0,
				"likes":"Medicines, Treasures, Ingredients, Food, Flooring, Wallpapers, Counters, Carpets.",
				"misc":"Can appear in any atmosphere. Purchasing items from the guild increases the chances.",
				"price_profit" : {
					"sell_n":128,
					"sell_h":257,
					"sell_l":57,
					"sell_c":44,
					"buy_n":36,
					"buy_h":90,
					"buy_l":20,
					"buy_c":17
				},
				"price_rep" : {
					"sell_n":105,
					"sell_h":236,
					"sell_l":52,
					"sell_c":42,
					"buy_n":70,
					"buy_h":157,
					"buy_l":35,
					"buy_c":28
				},
				"budget_init":1800,
				"budget_step":119820,
				"rep":sToI(getCookie("rct_rep_guildmaster")),
				"repcookie":"rct_rep_guildmaster"
			},			
			{
				"name":"Euria",
				"image":"euria.gif",
				"wiki":"https://web.archive.org/web/20220920053801/http://recettear.wikia.com/wiki/Euria",
				"atmos_ld":6,
				"atmos_gp":-8,
				"likes":"Rings, Treasures, Wallpapers, Carpets, Counters, Flooring, Necklaces.",
				"misc":"Does not buy; Only sells. The more you buy her insanely high prices, the more she appears.",
				"price_profit" : {
					"sell_n":123,
					"sell_h":247,
					"sell_l":54,
					"sell_c":42,
					"buy_n":205,
					"buy_h":513,
					"buy_l":113,
					"buy_c":93
				},
				"price_rep" : {
					"sell_n":105,
					"sell_h":236,
					"sell_l":52,
					"sell_c":42,
					"buy_n":205,
					"buy_h":513,
					"buy_l":113,
					"buy_c":93
				},
				"budget_init":0,
				"budget_step":0,
				"rep":sToI(getCookie("rct_rep_euria")),
				"repcookie":"rct_rep_euria"
			},
			{
				"name":"Alouette",
				"image":"alouette.gif",
				"wiki":"https://web.archive.org/web/20220920053801/http://recettear.wikia.com/wiki/Alouette",
				"atmos_ld":0,
				"atmos_gp":-10,
				"likes":"Medicines, Clothes, Bracelets, Hats, Charms, Necklaces, Scarves, Shoes, Rings, Treasures, Food.",
				"misc":"Favors gaudy generally, may make random appearances on other atmospheres.",
				"price_profit" : {
					"sell_n":148,
					"sell_h":297,
					"sell_l":66,
					"sell_c":51,
					"buy_n":16,
					"buy_h":40,
					"buy_l":9,
					"buy_c":8
				},
				"price_rep" : {
					"sell_n":105,
					"sell_h":236,
					"sell_l":52,
					"sell_c":42,
					"buy_n":70,
					"buy_h":157,
					"buy_l":35,
					"buy_c":28
				},
				"budget_init":1200000,
				"budget_step":1080000,
				"rep":sToI(getCookie("rct_rep_alouette")),
				"repcookie":"rct_rep_alouette"
			},
			{
				"name":"Prime",
				"image":"prime.gif",
				"wiki":"https://web.archive.org/web/20220920053801/http://recettear.wikia.com/wiki/Prime",
				"atmos_ld":4,
				"atmos_gp":-3,
				"likes":"Swords, Daggers, Staves, Bows, Spears, Gloves, Claws, Arm Parts.",
				"misc":"Favors dark generally, may appear whenever Alouette appears.",
				"price_profit" : {
					"sell_n":103,
					"sell_h":207,
					"sell_l":45,
					"sell_c":35,
					"buy_n":61,
					"buy_h":153,
					"buy_l":34,
					"buy_c":28
				},
				"price_rep" : {
					"sell_n":103,
					"sell_h":207,
					"sell_l":45,
					"sell_c":35,
					"buy_n":70,
					"buy_h":157,
					"buy_l":35,
					"buy_c":28
				},
				"budget_init":12000,
				"budget_step":58800,
				"rep":sToI(getCookie("rct_rep_prime")),
				"repcookie":"rct_rep_prime"
			}
			
		]
		
		};
	
	return data;
}

function addCustomer(c) {
	var table = $("#customers");
	var row = $(document.createElement("tr"));
	row.addClass("row_customer");
	
	//name
	var popup_customer = $(document.createElement("span"));
	popup_customer.addClass("popup");
	popup_customer.addClass("popup_customer");
	
	var divPortrait = $(document.createElement("div"));
	divPortrait.addClass("div_portrait");
	if (c.image != null) {
		var imgPortrait = $(document.createElement("img"));
		imgPortrait.attr("src","res/"+c.image);
		divPortrait.append(imgPortrait);
	} else {
		divPortrait.text("?");
	}
	
	var spanPortraitName = $(document.createElement("span"));
	spanPortraitName.addClass("span_portraitname");
	spanPortraitName.text(c.name);
	
	var divAtmos = $(document.createElement("div"));
	divAtmos.addClass("div_atmos");
	
	var atmosTarget = $(document.createElement("div"));
	atmosTarget.addClass("atmos_target");
	atmosTarget.css({"top":(4+((c.atmos_ld+10)*10))+"px","left":(4+((c.atmos_gp+10)*12))+"px"});
	divAtmos.append(atmosTarget);
	
	var pMisc = $(document.createElement("p"));
	pMisc.addClass("p_misc");
	pMisc.text(c.misc);
	
	var spanReadMore = $(document.createElement("span"));
	spanReadMore.addClass("span_readmore");
	spanReadMore.text("Click the name you're hovering over to read more on the wiki!");
	
	popup_customer.append(divPortrait);
	popup_customer.append(spanPortraitName);
	popup_customer.append(divAtmos);
	popup_customer.append(pMisc);
	
	popup_customer.append(spanReadMore);
	
	$('body').append(popup_customer);
	
	var item = $(document.createElement("td"));
	var spnName = $(document.createElement("span"));
	spnName.text(c.name);
	spnName.addClass("spn_name");
	spnName.addClass("spn_hover");
	spnName.hover(function(){
			popup_customer.show();
		},function(){
			popup_customer.hide();
		});
	spnName.click(function(){
			window.open(c.wiki, '_blank');
		});
	item.append(spnName);
	item.addClass("data_name");
	item.addClass("cell_name");
	row.append(item);
	
	//Sell prices
	item = $(document.createElement("td"));
	item.text(c.price_profit.sell_n+"%");
	item.attr("data-rct-profit",c.price_profit.sell_n+"%");
	item.attr("data-rct-rep",c.price_rep.sell_n+"%");
	item.addClass("data_selln");
	item.addClass("price_n");
	item.addClass("cell_prices");
	row.append(item);
	
	item = $(document.createElement("td")); 
	item.text(c.price_profit.sell_h+"%");
	item.attr("data-rct-profit",c.price_profit.sell_h+"%");
	item.attr("data-rct-rep",c.price_rep.sell_h+"%");
	item.addClass("data_sellh");
	item.addClass("price_h");
	item.addClass("cell_prices");
	row.append(item);
	
	item = $(document.createElement("td")); 
	item.text(c.price_profit.sell_l+"%");
	item.attr("data-rct-profit",c.price_profit.sell_l+"%");
	item.attr("data-rct-rep",c.price_rep.sell_l+"%");
	item.addClass("data_selll");
	item.addClass("price_l");
	item.addClass("cell_prices");
	row.append(item);
	
	item = $(document.createElement("td")); 
	item.text(c.price_profit.sell_c+"%");
	item.attr("data-rct-profit",c.price_profit.sell_c+"%");
	item.attr("data-rct-rep",c.price_rep.sell_c+"%");
	item.addClass("data_sellc");
	item.addClass("price_c");
	item.addClass("cell_prices");
	row.append(item);
	
	//Buy prices
	item = $(document.createElement("td")); 
	item.text(c.price_profit.buy_n+"%");
	item.attr("data-rct-profit",c.price_profit.buy_n+"%");
	item.attr("data-rct-rep",c.price_rep.buy_n+"%");
	item.addClass("data_buyn");
	item.addClass("price_n");
	item.addClass("cell_priceb");
	row.append(item);
	
	item = $(document.createElement("td")); 
	item.text(c.price_profit.buy_h+"%");
	item.attr("data-rct-profit",c.price_profit.buy_h+"%");
	item.attr("data-rct-rep",c.price_rep.buy_h+"%");
	item.addClass("data_buyh");
	item.addClass("price_h");
	item.addClass("cell_priceb");
	row.append(item);
	
	item = $(document.createElement("td")); 
	item.text(c.price_profit.buy_l+"%");
	item.attr("data-rct-profit",c.price_profit.buy_l+"%");
	item.attr("data-rct-rep",c.price_rep.buy_l+"%");
	item.addClass("data_buyl");
	item.addClass("price_l");
	item.addClass("cell_priceb");
	row.append(item);
	
	item = $(document.createElement("td")); 
	item.text(c.price_profit.buy_c+"%");
	item.attr("data-rct-profit",c.price_profit.buy_c+"%");
	item.attr("data-rct-rep",c.price_rep.buy_c+"%");
	item.addClass("data_buyc");
	item.addClass("price_c");
	item.addClass("cell_priceb");
	row.append(item);
	
	//Reputation
	item = $(document.createElement("td")); 
	item.addClass("data_rep");
	item.addClass("cell_rep");
	
	var spnRep = $(document.createElement("span"));
	spnRep.addClass("spn_rep");
	spnRep.text(c.rep);
	
	var btnLeft = $(document.createElement("div"));
	btnLeft.addClass("btn_repdown");
	btnLeft.click(function() {
			var span = $(this).parent().children(".spn_rep");
			var budget = $(this).parent().next().children(".spn_budget");
			var rep = c.rep;
			if (rep > 0) {
				--rep;
				c.rep = rep;
			}
			span.text(rep);
			budget.text(c.budget_init + (rep * c.budget_step));
			budget.attr("data-formula", c.budget_init + " + (" + rep + " \u00D7 " + c.budget_step + ")");
			setCookie(c.repcookie,rep+"",60);
		});
	
	var btnRight = $(document.createElement("div"));
	btnRight.addClass("btn_repup");
	btnRight.click(function() {
			var span = $(this).parent().children(".spn_rep");
			var budget = $(this).parent().next().children(".spn_budget");
			var rep = c.rep;
			if (rep < 10) {
				++rep;
				c.rep = rep;
			}
			span.text(rep);
			budget.text(c.budget_init + (rep * c.budget_step));
			budget.attr("data-formula", c.budget_init + " + (" + rep + " \u00D7 " + c.budget_step + ")");
			setCookie(c.repcookie,rep+"",60);
		});
	
	
	item.append(btnLeft);
	item.append(spnRep);
	item.append(btnRight);
	row.append(item);
	
	//Budget
	var popup_budget = $(document.createElement("div"));
	popup_budget.addClass("popup");
	popup_budget.addClass("popup_budget");
	
	$('body').append(popup_budget);
	
	item = $(document.createElement("td"));
	item.addClass("data_budget");
	item.addClass("cell_budget");
	var spn_budget = $(document.createElement("span"));
	spn_budget.text(c.budget_init + (c.budget_step*c.rep));
	spn_budget.attr("data-formula", c.budget_init + " + (" + c.rep + " × " + c.budget_step + ")");
	spn_budget.addClass("spn_budget");
	spn_budget.addClass("spn_hover");
	spn_budget.hover(function(){
			popup_budget.text($(this).attr("data-formula"));
			popup_budget.css({"top":($(this).position().top+30)+"px", "right":"5px"});
			popup_budget.show();
		},function(){
			popup_budget.hide();
		});
	
	item.append(spn_budget);
	row.append(item);
	
	table.append(row);
	
}

//OnReady
$( document ).ready(function() {
	data = getData();
	customers = data.customers;
	
	var i;
	
	for (i = 0; i < customers.length; ++i) {
		addCustomer(customers[i]);
	}
	
	//popups
	var popup_profitrep = $(document.createElement("div"));
	popup_profitrep.addClass("popup");
	popup_profitrep.addClass("popup_profitrep");
	
	var popup_wktk = $(document.createElement("div"));
	popup_wktk.addClass("popup");
	popup_wktk.addClass("popup_wktk");
	popup_wktk.text("Hey there, thank you for using (or at least looking at) this handy tool I made. I enjoy playing Recettear, but after constantly having 2-3 wiki pages open, plus 1 text file to keep track of reputation I felt that it could be better/easier. So, I coded this page. This page shows you the optimal percentages to sell/buy stuff at, and lets you store your rep with each customer. It even calculates their budget based on the rep! Reputation is stored between sessions using cookies, so make sure you have those enabled if you want to use that feature. So. Credits. First of all there's EGS for making the game, and Carpe-Fulgur for being a great localizer. Then there's the Recettear Wikia, which provided most of the data I'm using here. And last but (hopefully) not that least there is me, coding this page while I should've been outside getting hit by fireworks or something. Have a bugreport or feature request? Post it to me on Steam, or in the thread I made in the Recettear Community Hub. Have a nice day, and fun gaming!");
	
	$('body').append(popup_profitrep);
	$('body').append(popup_wktk);
	
	//Other events
	//$("#wktk_logo").click(function(){
	//		window.open("https://web.archive.org/web/20220920053801/http://www.wekateka.com", '_blank');
	//	});
		
	$("#wktk_logo").hover(function(){			
			popup_wktk.show();
		},function(){
			popup_wktk.hide();
		});
	
	$("#toggle_profitrep").click(function(){
			toggleProfit();
		});
		
	$("#toggle_profitrep").hover(function(){
			if (rct_option_profit) {
				popup_profitrep.text("Currently showing percentages offering maximum profit, while avoiding haggeling. Click to change percentages to display more customer-friendly prices, leading to increased reputation and merchant XP at the cost of some profit.");
			} else {
				popup_profitrep.text("Currently showing percentages close to (Near) Pin prices, leading to increased customer reputation and Merchant XP. Click to change percentages to more profit-oriented ones.");
			}
				
			popup_profitrep.css({"bottom":"10%", "right":"5px"});
			popup_profitrep.show();
		},function(){
			popup_profitrep.hide();
		});
		
	//Table coloring
	$("#customers").find("tr:odd").css("background-color", "#3C2D28");
	$("#customers").find("tr:odd .cell_prices").css("background-color", "#273541");
	$("#customers").find("tr:odd .cell_priceb").css("background-color", "#293623");
});

