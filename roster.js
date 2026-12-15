/* Rajasthan BCI Post Roster - Multi-Filter Explorer */
(function () {
  "use strict";

  const ROSTER_DATA = {"meta":{"titleEn":"Basic Computer Instructor (BCI) - District & Category-Wise Post Roster","titleHi":"(\u0916) \u092c\u0947\u0938\u093f\u0915 \u0915\u092e\u094d\u092a\u094d\u092f\u0942\u091f\u0930 \u0905\u0928\u0941\u0926\u0947\u0936\u0915:-","rajKajRef":"22397996","page":"Page 5 of 26","districtCount":37,"categories":[{"key":"ur","labelEn":"Unreserved (UR)","labelHi":"\u0905\u0928\u093e\u0930\u0915\u094d\u0937\u093f\u0924 \u0935\u0930\u094d\u0917","percent":null},{"key":"ews","labelEn":"EWS (10%)","labelHi":"EWS \u0935\u0930\u094d\u0917 \u0915\u0941\u0932 10 \u092a\u094d\u0930\u0924\u093f\u0936\u0924","percent":10},{"key":"sc","labelEn":"SC (16%)","labelHi":"SC \u0935\u0930\u094d\u0917 \u0915\u0941\u0932 16 \u092a\u094d\u0930\u0924\u093f\u0936\u0924","percent":16},{"key":"st","labelEn":"ST (12%)","labelHi":"ST \u0935\u0930\u094d\u0917 \u0915\u0941\u0932 12 \u092a\u094d\u0930\u0924\u093f\u0936\u0924","percent":12},{"key":"obc","labelEn":"OBC (21%)","labelHi":"OBC \u0935\u0930\u094d\u0917 \u0915\u0941\u0932 21 \u092a\u094d\u0930\u0924\u093f\u0936\u0924","percent":21},{"key":"mbc","labelEn":"MBC (5%)","labelHi":"MBC \u0935\u0930\u094d\u0917 \u0915\u0941\u0932 05 \u092a\u094d\u0930\u0924\u093f\u0936\u0924","percent":5},{"key":"sahariya","labelEn":"Sahariya","labelHi":"\u0938\u0939\u0930\u093f\u092f\u093e \u0906\u0926\u093f\u092e \u091c\u093e\u0924\u093f \u0935\u0930\u094d\u0917","percent":null}]},"districts":[{"sno":1,"district":"AJMER","aliases":[],"isNewDistrict":false,"grandTotal":61,"backlogSC":{"total":10,"gen":7,"female":2,"widow":1,"divorcee":0},"backlogST":{"total":39,"gen":27,"female":8,"widow":3,"divorcee":1},"remainingTotal":12,"categories":{"ur":{"gen":2,"female":1,"total":3,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"ews":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sc":{"gen":2,"female":1,"total":3,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":3},"st":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"obc":{"gen":2,"female":1,"total":3,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"mbc":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":0,"viCarriedForward":4,"hi":0,"hiCarriedForward":4,"ld":0,"ldCarriedForward":4,"md":0,"mdCarriedForward":3,"currentTotal":0,"carriedForwardTotal":15,"allTotal":15},"sports":0},{"sno":2,"district":"ALWAR","aliases":[],"isNewDistrict":false,"grandTotal":42,"backlogSC":{"total":10,"gen":7,"female":2,"widow":1,"divorcee":0},"backlogST":{"total":23,"gen":16,"female":5,"widow":2,"divorcee":0},"remainingTotal":9,"categories":{"ur":{"gen":5,"female":1,"total":6,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":6},"ews":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0},"sc":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"st":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0},"obc":{"gen":2,"female":0,"total":2,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"mbc":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":1,"viCarriedForward":3,"hi":0,"hiCarriedForward":3,"ld":0,"ldCarriedForward":3,"md":0,"mdCarriedForward":3,"currentTotal":1,"carriedForwardTotal":12,"allTotal":13},"sports":1},{"sno":3,"district":"BARMER","aliases":[],"isNewDistrict":false,"grandTotal":187,"backlogSC":{"total":41,"gen":30,"female":8,"widow":3,"divorcee":0},"backlogST":{"total":33,"gen":22,"female":7,"widow":3,"divorcee":1},"remainingTotal":113,"categories":{"ur":{"gen":28,"female":12,"total":40,"femaleGen":8,"widow":3,"divorcee":1,"esm":5,"esmCarriedForward":12},"ews":{"gen":8,"female":4,"total":12,"femaleGen":3,"widow":0,"divorcee":1,"esm":1,"esmCarriedForward":3},"sc":{"gen":12,"female":6,"total":18,"femaleGen":4,"widow":2,"divorcee":0,"esm":2,"esmCarriedForward":5},"st":{"gen":10,"female":4,"total":14,"femaleGen":3,"widow":1,"divorcee":0,"esm":1,"esmCarriedForward":4},"obc":{"gen":16,"female":7,"total":23,"femaleGen":5,"widow":1,"divorcee":1,"esm":2,"esmCarriedForward":7},"mbc":{"gen":4,"female":2,"total":6,"femaleGen":1,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":2},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":1,"viCarriedForward":3,"hi":1,"hiCarriedForward":3,"ld":1,"ldCarriedForward":4,"md":1,"mdCarriedForward":3,"currentTotal":4,"carriedForwardTotal":13,"allTotal":17},"sports":2},{"sno":4,"district":"BHARATPUR","aliases":[],"isNewDistrict":false,"grandTotal":14,"backlogSC":{"total":4,"gen":3,"female":1,"widow":0,"divorcee":0},"backlogST":{"total":10,"gen":7,"female":2,"widow":1,"divorcee":0},"remainingTotal":0,"categories":{"ur":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0},"ews":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0},"sc":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0},"st":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"obc":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0},"mbc":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":0,"viCarriedForward":2,"hi":0,"hiCarriedForward":2,"ld":0,"ldCarriedForward":1,"md":0,"mdCarriedForward":1,"currentTotal":0,"carriedForwardTotal":6,"allTotal":6},"sports":0},{"sno":5,"district":"BHILWARA","aliases":[],"isNewDistrict":false,"grandTotal":140,"backlogSC":{"total":47,"gen":34,"female":9,"widow":4,"divorcee":0},"backlogST":{"total":47,"gen":33,"female":9,"widow":4,"divorcee":1},"remainingTotal":46,"categories":{"ur":{"gen":11,"female":5,"total":16,"femaleGen":4,"widow":1,"divorcee":0,"esm":2,"esmCarriedForward":14},"ews":{"gen":3,"female":1,"total":4,"femaleGen":0,"widow":0,"divorcee":1,"esm":0,"esmCarriedForward":4},"sc":{"gen":6,"female":2,"total":8,"femaleGen":2,"widow":0,"divorcee":0,"esm":1,"esmCarriedForward":7},"st":{"gen":4,"female":1,"total":5,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":5},"obc":{"gen":7,"female":3,"total":10,"femaleGen":2,"widow":0,"divorcee":1,"esm":1,"esmCarriedForward":9},"mbc":{"gen":2,"female":1,"total":3,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":3},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":1,"viCarriedForward":5,"hi":0,"hiCarriedForward":5,"ld":0,"ldCarriedForward":5,"md":1,"mdCarriedForward":4,"currentTotal":2,"carriedForwardTotal":19,"allTotal":21},"sports":1},{"sno":6,"district":"BIKANER","aliases":[],"isNewDistrict":false,"grandTotal":83,"backlogSC":{"total":17,"gen":13,"female":3,"widow":1,"divorcee":0},"backlogST":{"total":29,"gen":20,"female":6,"widow":2,"divorcee":1},"remainingTotal":37,"categories":{"ur":{"gen":9,"female":4,"total":13,"femaleGen":2,"widow":1,"divorcee":1,"esm":1,"esmCarriedForward":11},"ews":{"gen":2,"female":1,"total":3,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"sc":{"gen":5,"female":2,"total":7,"femaleGen":1,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":5},"st":{"gen":3,"female":1,"total":4,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":4},"obc":{"gen":5,"female":3,"total":8,"femaleGen":2,"widow":1,"divorcee":0,"esm":1,"esmCarriedForward":6},"mbc":{"gen":1,"female":1,"total":2,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":0,"viCarriedForward":3,"hi":0,"hiCarriedForward":3,"ld":0,"ldCarriedForward":0,"md":1,"mdCarriedForward":2,"currentTotal":1,"carriedForwardTotal":8,"allTotal":9},"sports":0},{"sno":7,"district":"BUNDI","aliases":[],"isNewDistrict":false,"grandTotal":62,"backlogSC":{"total":9,"gen":6,"female":2,"widow":1,"divorcee":0},"backlogST":{"total":19,"gen":13,"female":4,"widow":2,"divorcee":0},"remainingTotal":34,"categories":{"ur":{"gen":9,"female":4,"total":13,"femaleGen":2,"widow":2,"divorcee":0,"esm":1,"esmCarriedForward":10},"ews":{"gen":2,"female":1,"total":3,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":3},"sc":{"gen":4,"female":2,"total":6,"femaleGen":2,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":4},"st":{"gen":3,"female":1,"total":4,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":4},"obc":{"gen":5,"female":2,"total":7,"femaleGen":1,"widow":0,"divorcee":1,"esm":0,"esmCarriedForward":6},"mbc":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":0,"viCarriedForward":3,"hi":1,"hiCarriedForward":2,"ld":1,"ldCarriedForward":1,"md":0,"mdCarriedForward":2,"currentTotal":2,"carriedForwardTotal":8,"allTotal":10},"sports":1},{"sno":8,"district":"CHITTORGARH","aliases":["CHITTAURGARH"],"isNewDistrict":false,"grandTotal":61,"backlogSC":{"total":13,"gen":9,"female":3,"widow":1,"divorcee":0},"backlogST":{"total":20,"gen":14,"female":4,"widow":2,"divorcee":0},"remainingTotal":28,"categories":{"ur":{"gen":7,"female":3,"total":10,"femaleGen":2,"widow":1,"divorcee":0,"esm":1,"esmCarriedForward":8},"ews":{"gen":1,"female":1,"total":2,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"sc":{"gen":4,"female":1,"total":5,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"st":{"gen":2,"female":1,"total":3,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":3},"obc":{"gen":5,"female":1,"total":6,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":4},"mbc":{"gen":1,"female":1,"total":2,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":1,"viCarriedForward":2,"hi":0,"hiCarriedForward":2,"ld":0,"ldCarriedForward":2,"md":0,"mdCarriedForward":2,"currentTotal":1,"carriedForwardTotal":8,"allTotal":9},"sports":1},{"sno":9,"district":"CHURU","aliases":[],"isNewDistrict":false,"grandTotal":153,"backlogSC":{"total":56,"gen":40,"female":11,"widow":4,"divorcee":1},"backlogST":{"total":53,"gen":37,"female":11,"widow":4,"divorcee":1},"remainingTotal":44,"categories":{"ur":{"gen":10,"female":5,"total":15,"femaleGen":4,"widow":1,"divorcee":0,"esm":1,"esmCarriedForward":14},"ews":{"gen":3,"female":1,"total":4,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":4},"sc":{"gen":5,"female":2,"total":7,"femaleGen":1,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":7},"st":{"gen":4,"female":2,"total":6,"femaleGen":1,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":6},"obc":{"gen":6,"female":3,"total":9,"femaleGen":2,"widow":0,"divorcee":1,"esm":1,"esmCarriedForward":8},"mbc":{"gen":2,"female":1,"total":3,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":3},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":0,"viCarriedForward":5,"hi":0,"hiCarriedForward":5,"ld":0,"ldCarriedForward":5,"md":1,"mdCarriedForward":4,"currentTotal":1,"carriedForwardTotal":19,"allTotal":20},"sports":0},{"sno":10,"district":"DAUSA","aliases":[],"isNewDistrict":false,"grandTotal":29,"backlogSC":{"total":4,"gen":3,"female":1,"widow":0,"divorcee":0},"backlogST":{"total":4,"gen":3,"female":1,"widow":0,"divorcee":0},"remainingTotal":21,"categories":{"ur":{"gen":5,"female":2,"total":7,"femaleGen":1,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":6},"ews":{"gen":2,"female":1,"total":3,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"sc":{"gen":2,"female":2,"total":4,"femaleGen":1,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":3},"st":{"gen":1,"female":1,"total":2,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"obc":{"gen":3,"female":1,"total":4,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":4},"mbc":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":0,"viCarriedForward":2,"hi":0,"hiCarriedForward":2,"ld":1,"ldCarriedForward":0,"md":0,"mdCarriedForward":1,"currentTotal":1,"carriedForwardTotal":5,"allTotal":6},"sports":0},{"sno":11,"district":"DHAULPUR","aliases":["DHOLPUR"],"isNewDistrict":false,"grandTotal":64,"backlogSC":{"total":20,"gen":14,"female":4,"widow":2,"divorcee":0},"backlogST":{"total":15,"gen":11,"female":3,"widow":1,"divorcee":0},"remainingTotal":29,"categories":{"ur":{"gen":6,"female":3,"total":9,"femaleGen":3,"widow":0,"divorcee":0,"esm":1,"esmCarriedForward":7},"ews":{"gen":2,"female":1,"total":3,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"sc":{"gen":4,"female":1,"total":5,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"st":{"gen":3,"female":1,"total":4,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":2},"obc":{"gen":4,"female":2,"total":6,"femaleGen":2,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":4},"mbc":{"gen":1,"female":1,"total":2,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":0,"viCarriedForward":2,"hi":0,"hiCarriedForward":2,"ld":0,"ldCarriedForward":2,"md":1,"mdCarriedForward":1,"currentTotal":1,"carriedForwardTotal":7,"allTotal":8},"sports":0},{"sno":12,"district":"GANGANAGAR","aliases":["SRI GANGANAGAR","SRIGANGANAGAR"],"isNewDistrict":false,"grandTotal":70,"backlogSC":{"total":20,"gen":14,"female":4,"widow":2,"divorcee":0},"backlogST":{"total":32,"gen":22,"female":6,"widow":3,"divorcee":1},"remainingTotal":18,"categories":{"ur":{"gen":5,"female":2,"total":7,"femaleGen":1,"widow":0,"divorcee":1,"esm":0,"esmCarriedForward":7},"ews":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sc":{"gen":2,"female":1,"total":3,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":3},"st":{"gen":1,"female":1,"total":2,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":2},"obc":{"gen":2,"female":2,"total":4,"femaleGen":1,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":4},"mbc":{"gen":0,"female":1,"total":1,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":0,"viCarriedForward":3,"hi":0,"hiCarriedForward":3,"ld":0,"ldCarriedForward":3,"md":1,"mdCarriedForward":2,"currentTotal":1,"carriedForwardTotal":11,"allTotal":12},"sports":0},{"sno":13,"district":"HANUMANGARH","aliases":[],"isNewDistrict":false,"grandTotal":96,"backlogSC":{"total":27,"gen":20,"female":5,"widow":2,"divorcee":0},"backlogST":{"total":33,"gen":22,"female":7,"widow":3,"divorcee":1},"remainingTotal":36,"categories":{"ur":{"gen":9,"female":5,"total":14,"femaleGen":4,"widow":1,"divorcee":0,"esm":1,"esmCarriedForward":12},"ews":{"gen":2,"female":1,"total":3,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"sc":{"gen":4,"female":2,"total":6,"femaleGen":1,"widow":0,"divorcee":1,"esm":0,"esmCarriedForward":5},"st":{"gen":3,"female":2,"total":5,"femaleGen":1,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":4},"obc":{"gen":5,"female":2,"total":7,"femaleGen":1,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":7},"mbc":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":1,"viCarriedForward":3,"hi":0,"hiCarriedForward":3,"ld":0,"ldCarriedForward":2,"md":0,"mdCarriedForward":3,"currentTotal":1,"carriedForwardTotal":11,"allTotal":12},"sports":1},{"sno":14,"district":"JAIPUR","aliases":[],"isNewDistrict":false,"grandTotal":68,"backlogSC":{"total":29,"gen":20,"female":6,"widow":2,"divorcee":1},"backlogST":{"total":14,"gen":10,"female":3,"widow":1,"divorcee":0},"remainingTotal":25,"categories":{"ur":{"gen":5,"female":2,"total":7,"femaleGen":1,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":7},"ews":{"gen":2,"female":1,"total":3,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"sc":{"gen":3,"female":1,"total":4,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":4},"st":{"gen":2,"female":1,"total":3,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"obc":{"gen":5,"female":1,"total":6,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":6},"mbc":{"gen":1,"female":1,"total":2,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":2},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":0,"viCarriedForward":4,"hi":0,"hiCarriedForward":5,"ld":0,"ldCarriedForward":1,"md":1,"mdCarriedForward":4,"currentTotal":1,"carriedForwardTotal":14,"allTotal":15},"sports":0},{"sno":15,"district":"JAISALMER","aliases":[],"isNewDistrict":false,"grandTotal":53,"backlogSC":{"total":14,"gen":10,"female":3,"widow":1,"divorcee":0},"backlogST":{"total":12,"gen":9,"female":2,"widow":1,"divorcee":0},"remainingTotal":27,"categories":{"ur":{"gen":8,"female":4,"total":12,"femaleGen":3,"widow":1,"divorcee":0,"esm":1,"esmCarriedForward":4},"ews":{"gen":2,"female":0,"total":2,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sc":{"gen":2,"female":2,"total":4,"femaleGen":2,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"st":{"gen":2,"female":1,"total":3,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"obc":{"gen":4,"female":1,"total":5,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":3},"mbc":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":1,"viCarriedForward":1,"hi":1,"hiCarriedForward":1,"ld":0,"ldCarriedForward":1,"md":0,"mdCarriedForward":1,"currentTotal":2,"carriedForwardTotal":4,"allTotal":6},"sports":0},{"sno":16,"district":"JALORE","aliases":["JALOR"],"isNewDistrict":false,"grandTotal":179,"backlogSC":{"total":35,"gen":24,"female":7,"widow":3,"divorcee":1},"backlogST":{"total":36,"gen":25,"female":7,"widow":3,"divorcee":1},"remainingTotal":108,"categories":{"ur":{"gen":29,"female":13,"total":42,"femaleGen":8,"widow":4,"divorcee":1,"esm":5,"esmCarriedForward":13},"ews":{"gen":7,"female":3,"total":10,"femaleGen":2,"widow":1,"divorcee":0,"esm":1,"esmCarriedForward":4},"sc":{"gen":12,"female":5,"total":17,"femaleGen":3,"widow":1,"divorcee":1,"esm":2,"esmCarriedForward":6},"st":{"gen":8,"female":4,"total":12,"femaleGen":3,"widow":1,"divorcee":0,"esm":1,"esmCarriedForward":4},"obc":{"gen":15,"female":7,"total":22,"femaleGen":5,"widow":2,"divorcee":0,"esm":2,"esmCarriedForward":7},"mbc":{"gen":3,"female":2,"total":5,"femaleGen":2,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":2,"viCarriedForward":2,"hi":1,"hiCarriedForward":3,"ld":1,"ldCarriedForward":3,"md":1,"mdCarriedForward":3,"currentTotal":5,"carriedForwardTotal":11,"allTotal":16},"sports":2},{"sno":17,"district":"JHALAWAR","aliases":[],"isNewDistrict":false,"grandTotal":88,"backlogSC":{"total":24,"gen":17,"female":5,"widow":2,"divorcee":0},"backlogST":{"total":19,"gen":13,"female":4,"widow":2,"divorcee":0},"remainingTotal":45,"categories":{"ur":{"gen":12,"female":5,"total":17,"femaleGen":3,"widow":1,"divorcee":1,"esm":2,"esmCarriedForward":10},"ews":{"gen":3,"female":2,"total":5,"femaleGen":1,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":3},"sc":{"gen":5,"female":2,"total":7,"femaleGen":2,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":4},"st":{"gen":4,"female":1,"total":5,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"obc":{"gen":6,"female":3,"total":9,"femaleGen":2,"widow":0,"divorcee":1,"esm":1,"esmCarriedForward":6},"mbc":{"gen":2,"female":0,"total":2,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":0,"viCarriedForward":3,"hi":0,"hiCarriedForward":2,"ld":1,"ldCarriedForward":2,"md":0,"mdCarriedForward":2,"currentTotal":1,"carriedForwardTotal":9,"allTotal":10},"sports":1},{"sno":18,"district":"JHUNJHUNU","aliases":["JHUNJHUNUN"],"isNewDistrict":false,"grandTotal":121,"backlogSC":{"total":51,"gen":36,"female":10,"widow":4,"divorcee":1},"backlogST":{"total":54,"gen":38,"female":11,"widow":4,"divorcee":1},"remainingTotal":16,"categories":{"ur":{"gen":3,"female":1,"total":4,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":4},"ews":{"gen":1,"female":1,"total":2,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"sc":{"gen":2,"female":1,"total":3,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"st":{"gen":1,"female":1,"total":2,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"obc":{"gen":3,"female":1,"total":4,"femaleGen":0,"widow":0,"divorcee":1,"esm":0,"esmCarriedForward":4},"mbc":{"gen":0,"female":1,"total":1,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":0,"viCarriedForward":5,"hi":0,"hiCarriedForward":5,"ld":0,"ldCarriedForward":4,"md":1,"mdCarriedForward":4,"currentTotal":1,"carriedForwardTotal":18,"allTotal":19},"sports":0},{"sno":19,"district":"JODHPUR","aliases":[],"isNewDistrict":false,"grandTotal":90,"backlogSC":{"total":27,"gen":19,"female":5,"widow":2,"divorcee":1},"backlogST":{"total":43,"gen":30,"female":9,"widow":3,"divorcee":1},"remainingTotal":20,"categories":{"ur":{"gen":4,"female":2,"total":6,"femaleGen":2,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":6},"ews":{"gen":2,"female":0,"total":2,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"sc":{"gen":3,"female":1,"total":4,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":4},"st":{"gen":2,"female":1,"total":3,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"obc":{"gen":3,"female":1,"total":4,"femaleGen":0,"widow":0,"divorcee":1,"esm":0,"esmCarriedForward":4},"mbc":{"gen":0,"female":1,"total":1,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":0,"viCarriedForward":3,"hi":0,"hiCarriedForward":4,"ld":0,"ldCarriedForward":3,"md":1,"mdCarriedForward":3,"currentTotal":1,"carriedForwardTotal":13,"allTotal":14},"sports":0},{"sno":20,"district":"KARAULI","aliases":[],"isNewDistrict":false,"grandTotal":19,"backlogSC":{"total":5,"gen":4,"female":1,"widow":0,"divorcee":0},"backlogST":{"total":3,"gen":2,"female":1,"widow":0,"divorcee":0},"remainingTotal":11,"categories":{"ur":{"gen":3,"female":2,"total":5,"femaleGen":2,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":4},"ews":{"gen":0,"female":1,"total":1,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":1},"sc":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"st":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"obc":{"gen":2,"female":0,"total":2,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"mbc":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":1,"viCarriedForward":1,"hi":0,"hiCarriedForward":1,"ld":0,"ldCarriedForward":1,"md":0,"mdCarriedForward":1,"currentTotal":1,"carriedForwardTotal":4,"allTotal":5},"sports":1},{"sno":21,"district":"KOTA","aliases":[],"isNewDistrict":false,"grandTotal":44,"backlogSC":{"total":5,"gen":4,"female":1,"widow":0,"divorcee":0},"backlogST":{"total":7,"gen":5,"female":1,"widow":1,"divorcee":0},"remainingTotal":32,"categories":{"ur":{"gen":8,"female":4,"total":12,"femaleGen":2,"widow":2,"divorcee":0,"esm":1,"esmCarriedForward":9},"ews":{"gen":2,"female":1,"total":3,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":3},"sc":{"gen":3,"female":2,"total":5,"femaleGen":2,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":4},"st":{"gen":2,"female":2,"total":4,"femaleGen":2,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"obc":{"gen":5,"female":2,"total":7,"femaleGen":1,"widow":0,"divorcee":1,"esm":0,"esmCarriedForward":5},"mbc":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":0,"viCarriedForward":3,"hi":1,"hiCarriedForward":2,"ld":1,"ldCarriedForward":2,"md":0,"mdCarriedForward":2,"currentTotal":2,"carriedForwardTotal":9,"allTotal":11},"sports":1},{"sno":22,"district":"NAGAUR","aliases":[],"isNewDistrict":false,"grandTotal":65,"backlogSC":{"total":19,"gen":13,"female":4,"widow":2,"divorcee":0},"backlogST":{"total":26,"gen":18,"female":5,"widow":2,"divorcee":1},"remainingTotal":20,"categories":{"ur":{"gen":7,"female":3,"total":10,"femaleGen":2,"widow":0,"divorcee":1,"esm":1,"esmCarriedForward":8},"ews":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sc":{"gen":2,"female":1,"total":3,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"st":{"gen":1,"female":1,"total":2,"femaleGen":0,"widow":0,"divorcee":1,"esm":0,"esmCarriedForward":2},"obc":{"gen":3,"female":1,"total":4,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":4},"mbc":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":1,"viCarriedForward":2,"hi":0,"hiCarriedForward":2,"ld":0,"ldCarriedForward":2,"md":0,"mdCarriedForward":2,"currentTotal":1,"carriedForwardTotal":8,"allTotal":9},"sports":0},{"sno":23,"district":"PALI","aliases":[],"isNewDistrict":false,"grandTotal":119,"backlogSC":{"total":33,"gen":22,"female":7,"widow":3,"divorcee":1},"backlogST":{"total":40,"gen":28,"female":8,"widow":3,"divorcee":1},"remainingTotal":46,"categories":{"ur":{"gen":12,"female":5,"total":17,"femaleGen":4,"widow":1,"divorcee":0,"esm":2,"esmCarriedForward":14},"ews":{"gen":3,"female":2,"total":5,"femaleGen":1,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":4},"sc":{"gen":6,"female":2,"total":8,"femaleGen":1,"widow":1,"divorcee":0,"esm":1,"esmCarriedForward":6},"st":{"gen":4,"female":1,"total":5,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":5},"obc":{"gen":6,"female":3,"total":9,"femaleGen":2,"widow":1,"divorcee":0,"esm":1,"esmCarriedForward":8},"mbc":{"gen":2,"female":0,"total":2,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":0,"viCarriedForward":3,"hi":1,"hiCarriedForward":3,"ld":1,"ldCarriedForward":3,"md":0,"mdCarriedForward":3,"currentTotal":2,"carriedForwardTotal":12,"allTotal":14},"sports":1},{"sno":24,"district":"RAJSAMAND","aliases":[],"isNewDistrict":false,"grandTotal":83,"backlogSC":{"total":32,"gen":22,"female":6,"widow":3,"divorcee":1},"backlogST":{"total":30,"gen":21,"female":6,"widow":2,"divorcee":1},"remainingTotal":21,"categories":{"ur":{"gen":5,"female":3,"total":8,"femaleGen":2,"widow":0,"divorcee":1,"esm":1,"esmCarriedForward":7},"ews":{"gen":1,"female":1,"total":2,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"sc":{"gen":3,"female":1,"total":4,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":4},"st":{"gen":2,"female":0,"total":2,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"obc":{"gen":3,"female":1,"total":4,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":4},"mbc":{"gen":0,"female":1,"total":1,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":0,"viCarriedForward":3,"hi":0,"hiCarriedForward":2,"ld":0,"ldCarriedForward":3,"md":1,"mdCarriedForward":2,"currentTotal":1,"carriedForwardTotal":10,"allTotal":11},"sports":0},{"sno":25,"district":"S. MADHOPUR","aliases":["SAWAI MADHOPUR","S.MADHOPUR","SAWAI_MADHOPUR"],"isNewDistrict":false,"grandTotal":34,"backlogSC":{"total":6,"gen":5,"female":1,"widow":0,"divorcee":0},"backlogST":{"total":6,"gen":5,"female":1,"widow":0,"divorcee":0},"remainingTotal":22,"categories":{"ur":{"gen":5,"female":3,"total":8,"femaleGen":3,"widow":0,"divorcee":0,"esm":1,"esmCarriedForward":7},"ews":{"gen":2,"female":1,"total":3,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"sc":{"gen":2,"female":2,"total":4,"femaleGen":2,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"st":{"gen":2,"female":0,"total":2,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"obc":{"gen":3,"female":1,"total":4,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":4},"mbc":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":0,"viCarriedForward":2,"hi":0,"hiCarriedForward":2,"ld":0,"ldCarriedForward":2,"md":1,"mdCarriedForward":1,"currentTotal":1,"carriedForwardTotal":7,"allTotal":8},"sports":0},{"sno":26,"district":"SIKAR","aliases":[],"isNewDistrict":false,"grandTotal":106,"backlogSC":{"total":23,"gen":16,"female":5,"widow":2,"divorcee":0},"backlogST":{"total":53,"gen":37,"female":11,"widow":4,"divorcee":1},"remainingTotal":30,"categories":{"ur":{"gen":7,"female":3,"total":10,"femaleGen":2,"widow":1,"divorcee":0,"esm":1,"esmCarriedForward":9},"ews":{"gen":2,"female":1,"total":3,"femaleGen":0,"widow":0,"divorcee":1,"esm":0,"esmCarriedForward":3},"sc":{"gen":3,"female":2,"total":5,"femaleGen":2,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":5},"st":{"gen":2,"female":1,"total":3,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":3},"obc":{"gen":5,"female":2,"total":7,"femaleGen":1,"widow":0,"divorcee":1,"esm":0,"esmCarriedForward":7},"mbc":{"gen":1,"female":1,"total":2,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":2},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":1,"viCarriedForward":5,"hi":0,"hiCarriedForward":5,"ld":0,"ldCarriedForward":4,"md":1,"mdCarriedForward":3,"currentTotal":2,"carriedForwardTotal":17,"allTotal":19},"sports":1},{"sno":27,"district":"SIROHI","aliases":[],"isNewDistrict":false,"grandTotal":49,"backlogSC":{"total":11,"gen":8,"female":2,"widow":1,"divorcee":0},"backlogST":{"total":14,"gen":10,"female":3,"widow":1,"divorcee":0},"remainingTotal":24,"categories":{"ur":{"gen":5,"female":3,"total":8,"femaleGen":2,"widow":0,"divorcee":1,"esm":1,"esmCarriedForward":5},"ews":{"gen":2,"female":1,"total":3,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"sc":{"gen":3,"female":1,"total":4,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":2},"st":{"gen":2,"female":1,"total":3,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"obc":{"gen":3,"female":2,"total":5,"femaleGen":2,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"mbc":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":0,"viCarriedForward":1,"hi":0,"hiCarriedForward":2,"ld":1,"ldCarriedForward":1,"md":0,"mdCarriedForward":1,"currentTotal":1,"carriedForwardTotal":5,"allTotal":6},"sports":1},{"sno":28,"district":"TONK","aliases":[],"isNewDistrict":false,"grandTotal":44,"backlogSC":{"total":8,"gen":5,"female":2,"widow":1,"divorcee":0},"backlogST":{"total":12,"gen":9,"female":2,"widow":1,"divorcee":0},"remainingTotal":24,"categories":{"ur":{"gen":8,"female":3,"total":11,"femaleGen":2,"widow":1,"divorcee":0,"esm":1,"esmCarriedForward":9},"ews":{"gen":2,"female":0,"total":2,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"sc":{"gen":2,"female":1,"total":3,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":3},"st":{"gen":2,"female":0,"total":2,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"obc":{"gen":3,"female":2,"total":5,"femaleGen":1,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":5},"mbc":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":1,"viCarriedForward":1,"hi":0,"hiCarriedForward":2,"ld":0,"ldCarriedForward":1,"md":0,"mdCarriedForward":2,"currentTotal":1,"carriedForwardTotal":6,"allTotal":7},"sports":0},{"sno":29,"district":"UDAIPUR","aliases":[],"isNewDistrict":false,"grandTotal":41,"backlogSC":{"total":4,"gen":3,"female":1,"widow":0,"divorcee":0},"backlogST":{"total":16,"gen":12,"female":3,"widow":1,"divorcee":0},"remainingTotal":21,"categories":{"ur":{"gen":5,"female":2,"total":7,"femaleGen":1,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":6},"ews":{"gen":2,"female":0,"total":2,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"sc":{"gen":2,"female":1,"total":3,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":3},"st":{"gen":2,"female":1,"total":3,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"obc":{"gen":4,"female":1,"total":5,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":4},"mbc":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":0,"viCarriedForward":2,"hi":0,"hiCarriedForward":2,"ld":1,"ldCarriedForward":1,"md":0,"mdCarriedForward":1,"currentTotal":1,"carriedForwardTotal":6,"allTotal":7},"sports":1},{"sno":30,"district":"BALOTRA","aliases":[],"isNewDistrict":true,"grandTotal":100,"backlogSC":{"total":27,"gen":20,"female":5,"widow":2,"divorcee":0},"backlogST":{"total":21,"gen":15,"female":4,"widow":2,"divorcee":0},"remainingTotal":52,"categories":{"ur":{"gen":15,"female":6,"total":21,"femaleGen":5,"widow":1,"divorcee":0,"esm":2,"esmCarriedForward":8},"ews":{"gen":4,"female":1,"total":5,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"sc":{"gen":6,"female":2,"total":8,"femaleGen":2,"widow":0,"divorcee":0,"esm":1,"esmCarriedForward":4},"st":{"gen":5,"female":1,"total":6,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"obc":{"gen":7,"female":3,"total":10,"femaleGen":2,"widow":1,"divorcee":0,"esm":1,"esmCarriedForward":5},"mbc":{"gen":1,"female":1,"total":2,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":1,"viCarriedForward":1,"hi":1,"hiCarriedForward":1,"ld":1,"ldCarriedForward":1,"md":0,"mdCarriedForward":1,"currentTotal":3,"carriedForwardTotal":4,"allTotal":7},"sports":1},{"sno":31,"district":"BEAWAR","aliases":[],"isNewDistrict":true,"grandTotal":46,"backlogSC":{"total":16,"gen":12,"female":3,"widow":1,"divorcee":0},"backlogST":{"total":25,"gen":17,"female":5,"widow":2,"divorcee":1},"remainingTotal":5,"categories":{"ur":{"gen":3,"female":1,"total":4,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":4},"ews":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0},"sc":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0},"st":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0},"obc":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"mbc":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":1,"viCarriedForward":2,"hi":0,"hiCarriedForward":2,"ld":0,"ldCarriedForward":2,"md":0,"mdCarriedForward":2,"currentTotal":1,"carriedForwardTotal":8,"allTotal":9},"sports":0},{"sno":32,"district":"DEEG","aliases":[],"isNewDistrict":true,"grandTotal":54,"backlogSC":{"total":7,"gen":5,"female":1,"widow":1,"divorcee":0},"backlogST":{"total":13,"gen":9,"female":3,"widow":1,"divorcee":0},"remainingTotal":34,"categories":{"ur":{"gen":11,"female":4,"total":15,"femaleGen":3,"widow":1,"divorcee":0,"esm":1,"esmCarriedForward":5},"ews":{"gen":3,"female":0,"total":3,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"sc":{"gen":4,"female":1,"total":5,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"st":{"gen":3,"female":0,"total":3,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"obc":{"gen":5,"female":2,"total":7,"femaleGen":2,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"mbc":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":1,"viCarriedForward":1,"hi":1,"hiCarriedForward":1,"ld":0,"ldCarriedForward":1,"md":0,"mdCarriedForward":1,"currentTotal":2,"carriedForwardTotal":4,"allTotal":6},"sports":0},{"sno":33,"district":"DIDWANA-KUCHAMAN","aliases":["DIDWANA KUCHAMAN","DEEDWANA KUCHAMAN"],"isNewDistrict":true,"grandTotal":38,"backlogSC":{"total":15,"gen":11,"female":3,"widow":1,"divorcee":0},"backlogST":{"total":22,"gen":16,"female":4,"widow":2,"divorcee":0},"remainingTotal":1,"categories":{"ur":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"ews":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0},"sc":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0},"st":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0},"obc":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0},"mbc":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":1,"viCarriedForward":2,"hi":0,"hiCarriedForward":1,"ld":0,"ldCarriedForward":1,"md":0,"mdCarriedForward":2,"currentTotal":1,"carriedForwardTotal":6,"allTotal":7},"sports":0},{"sno":34,"district":"PHALODI","aliases":[],"isNewDistrict":true,"grandTotal":50,"backlogSC":{"total":8,"gen":5,"female":2,"widow":1,"divorcee":0},"backlogST":{"total":13,"gen":9,"female":3,"widow":1,"divorcee":0},"remainingTotal":29,"categories":{"ur":{"gen":10,"female":3,"total":13,"femaleGen":2,"widow":1,"divorcee":0,"esm":1,"esmCarriedForward":5},"ews":{"gen":2,"female":0,"total":2,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sc":{"gen":3,"female":1,"total":4,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"st":{"gen":3,"female":0,"total":3,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"obc":{"gen":5,"female":1,"total":6,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"mbc":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":1,"viCarriedForward":1,"hi":1,"hiCarriedForward":1,"ld":0,"ldCarriedForward":1,"md":0,"mdCarriedForward":1,"currentTotal":2,"carriedForwardTotal":4,"allTotal":6},"sports":0},{"sno":35,"district":"KHAIRTHAL-TIJARA","aliases":["KHAIRTHAL TIJARA"],"isNewDistrict":true,"grandTotal":55,"backlogSC":{"total":8,"gen":5,"female":2,"widow":1,"divorcee":0},"backlogST":{"total":16,"gen":12,"female":3,"widow":1,"divorcee":0},"remainingTotal":31,"categories":{"ur":{"gen":10,"female":4,"total":14,"femaleGen":3,"widow":1,"divorcee":0,"esm":1,"esmCarriedForward":6},"ews":{"gen":3,"female":0,"total":3,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"sc":{"gen":3,"female":1,"total":4,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"st":{"gen":3,"female":0,"total":3,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"obc":{"gen":5,"female":1,"total":6,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":4},"mbc":{"gen":1,"female":0,"total":1,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":1,"viCarriedForward":1,"hi":1,"hiCarriedForward":2,"ld":0,"ldCarriedForward":2,"md":0,"mdCarriedForward":2,"currentTotal":2,"carriedForwardTotal":7,"allTotal":9},"sports":0},{"sno":36,"district":"KOTPUTLI-BEHROR","aliases":["KOTPUTLI BEHROR"],"isNewDistrict":true,"grandTotal":74,"backlogSC":{"total":7,"gen":5,"female":1,"widow":1,"divorcee":0},"backlogST":{"total":14,"gen":10,"female":3,"widow":1,"divorcee":0},"remainingTotal":53,"categories":{"ur":{"gen":15,"female":6,"total":21,"femaleGen":5,"widow":1,"divorcee":0,"esm":2,"esmCarriedForward":8},"ews":{"gen":4,"female":1,"total":5,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"sc":{"gen":6,"female":2,"total":8,"femaleGen":2,"widow":0,"divorcee":0,"esm":1,"esmCarriedForward":4},"st":{"gen":5,"female":1,"total":6,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"obc":{"gen":8,"female":3,"total":11,"femaleGen":2,"widow":1,"divorcee":0,"esm":1,"esmCarriedForward":5},"mbc":{"gen":2,"female":0,"total":2,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":0,"female":0,"total":0,"femaleGen":0,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":0}},"pwbd":{"vi":1,"viCarriedForward":2,"hi":1,"hiCarriedForward":2,"ld":1,"ldCarriedForward":0,"md":0,"mdCarriedForward":2,"currentTotal":3,"carriedForwardTotal":6,"allTotal":9},"sports":1},{"sno":37,"district":"BARAN","aliases":[],"isNewDistrict":false,"grandTotal":54,"backlogSC":{"total":2,"gen":2,"female":0,"widow":0,"divorcee":0},"backlogST":{"total":4,"gen":3,"female":1,"widow":0,"divorcee":0},"remainingTotal":48,"categories":{"ur":{"gen":12,"female":5,"total":17,"femaleGen":4,"widow":1,"divorcee":0,"esm":2,"esmCarriedForward":5},"ews":{"gen":3,"female":2,"total":5,"femaleGen":2,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":2},"sc":{"gen":3,"female":1,"total":4,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":2},"st":{"gen":2,"female":1,"total":3,"femaleGen":0,"widow":1,"divorcee":0,"esm":0,"esmCarriedForward":2},"obc":{"gen":3,"female":2,"total":5,"femaleGen":2,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":3},"mbc":{"gen":1,"female":1,"total":2,"femaleGen":1,"widow":0,"divorcee":0,"esm":0,"esmCarriedForward":1},"sahariya":{"gen":8,"female":4,"total":12,"femaleGen":2,"widow":2,"divorcee":0,"esm":1,"esmCarriedForward":0}},"pwbd":{"vi":0,"viCarriedForward":2,"hi":0,"hiCarriedForward":2,"ld":1,"ldCarriedForward":1,"md":1,"mdCarriedForward":1,"currentTotal":2,"carriedForwardTotal":6,"allTotal":8},"sports":1}],"totals":{"sno":0,"district":"TOTAL","aliases":[],"isNewDistrict":false,"grandTotal":2736,"backlogSC":{"total":694,"gen":493,"female":138,"widow":56,"divorcee":7},"backlogST":{"total":870,"gen":610,"female":176,"widow":69,"divorcee":15},"remainingTotal":1172,"categories":{"ur":{"gen":309,"female":134,"total":443,"femaleGen":94,"widow":32,"divorcee":8,"esm":39,"esmCarriedForward":274},"ews":{"gen":80,"female":31,"total":111,"femaleGen":22,"widow":6,"divorcee":3,"esm":2,"esmCarriedForward":76},"sc":{"gen":130,"female":55,"total":185,"femaleGen":39,"widow":14,"divorcee":2,"esm":8,"esmCarriedForward":123},"st":{"gen":95,"female":34,"total":129,"femaleGen":22,"widow":11,"divorcee":1,"esm":2,"esmCarriedForward":92},"obc":{"gen":169,"female":68,"total":237,"femaleGen":46,"widow":13,"divorcee":9,"esm":11,"esmCarriedForward":164},"mbc":{"gen":38,"female":17,"total":55,"femaleGen":8,"widow":9,"divorcee":0,"esm":0,"esmCarriedForward":42},"sahariya":{"gen":8,"female":4,"total":12,"femaleGen":2,"widow":2,"divorcee":0,"esm":1,"esmCarriedForward":0}},"pwbd":{"vi":19,"viCarriedForward":93,"hi":11,"hiCarriedForward":94,"ld":12,"ldCarriedForward":75,"md":14,"mdCarriedForward":78,"currentTotal":56,"carriedForwardTotal":340,"allTotal":396},"sports":19}};

  const CATEGORY_KEYS = ["ur", "ews", "sc", "st", "obc", "mbc", "sahariya"];
  const CAT_SHORT = {
    ur: { en: "UR", hi: "\u0905\u0928\u093e\u0930\u0915\u094d\u0937\u093f\u0924" },
    ews: { en: "EWS", hi: "EWS" },
    sc: { en: "SC", hi: "SC" },
    st: { en: "ST", hi: "ST" },
    obc: { en: "OBC", hi: "OBC" },
    mbc: { en: "MBC", hi: "MBC" },
    sahariya: { en: "Sahariya", hi: "\u0938\u0939\u0930\u093f\u092f\u093e" }
  };

  const SUBCAT_LABELS = {
    gen: { en: "Open / Gen", hi: "\u0938\u093e\u092e\u093e\u0928\u094d\u092f" },
    female: { en: "Female 30%", hi: "\u092e\u0939\u093f\u0932\u093e (30%)" },
    femaleGen: { en: "Female Gen 20%", hi: "\u0938\u093e\u092e\u093e\u0928\u094d\u092f \u092e\u0939\u093f\u0932\u093e" },
    widow: { en: "Widow 8%", hi: "\u0935\u093f\u0927\u0935\u093e (08%)" },
    divorcee: { en: "Divorcee 2%", hi: "\u092a\u0930\u093f\u0924\u094d\u092f\u0915\u094d\u0924\u093e (02%)" },
    esm: { en: "ESM 12.5%", hi: "\u092d\u0942.\u092a\u0942. \u0938\u0948\u0928\u093f\u0915 12.5%" },
    esmCarriedForward: { en: "ESM Carried Fwd", hi: "\u092d\u0942.\u092a\u0942. \u0938\u0948\u0928\u093f\u0915 (\u0905\u0917\u094d\u0930\u0947\u0937\u093f\u0924)" }
  };

  const SPECIAL_LABELS = {
    pwbd_current: { en: "PwBD 4% (Current)", hi: "\u0928\u093f\u0903\u0936\u0915\u094d\u0924\u091c\u0928 (1%x4)" },
    pwbd_cf: { en: "PwBD (Carried Fwd)", hi: "\u0928\u093f\u0903\u0936\u0915\u094d\u0924\u091c\u0928 (\u0905\u0917\u094d\u0930\u0947\u0937\u093f\u0924)" },
    vi: { en: "VI Blind/LV 1%", hi: "(\u0905) \u0926\u0943\u0937\u094d\u091f\u093f \u092c\u093e\u0927\u093f\u0924 1%" },
    viCarriedForward: { en: "VI Carried Fwd", hi: "(\u0905) \u0926\u0943\u0937\u094d\u091f\u093f \u092c\u093e\u0927\u093f\u0924 (\u0905\u0917\u094d\u0930\u0947\u0937\u093f\u0924)" },
    hi: { en: "HI Hearing 1%", hi: "(\u092c) \u0936\u094d\u0930\u0935\u0923 \u092c\u093e\u0927\u093f\u0924 1%" },
    hiCarriedForward: { en: "HI Carried Fwd", hi: "(\u092c) \u0936\u094d\u0930\u0935\u0923 \u092c\u093e\u0927\u093f\u0924 (\u0905\u0917\u094d\u0930\u0947\u0937\u093f\u0924)" },
    ld: { en: "LD Locomotor 1%", hi: "(\u0938\u0947) \u091a\u0932\u0928 \u0928\u093f\u0936\u0915\u094d\u0924\u0924\u093e 1%" },
    ldCarriedForward: { en: "LD Carried Fwd", hi: "(\u0938\u0947) \u091a\u0932\u0928 (\u0905\u0917\u094d\u0930\u0947\u0937\u093f\u0924)" },
    md: { en: "MD/ID Autism 1%", hi: "(\u0926/\u0908) \u092c\u0939\u0941 \u0926\u093f\u0935\u094d\u092f\u093e\u0902\u0917\u0924\u093e 1%" },
    mdCarriedForward: { en: "MD/ID Carried Fwd", hi: "(\u0926/\u0908) \u092c\u0939\u0941 \u0926\u093f\u0935\u094d\u092f\u093e\u0902\u0917\u0924\u093e (\u0905\u0917\u094d\u0930\u0947\u0937\u093f\u0924)" },
    sports: { en: "Sportsperson 2%", hi: "\u0909\u0924\u094d\u0915\u0943\u0937\u094d\u091f \u0916\u093f\u0932\u093e\u0921\u093c\u0940 2%" }
  };

  const I18N = {
    bi: {
      pageTitle: "Rajasthan BCI Seat Finder",
      kpiMatching: "Matching Seats (\u091a\u092f\u0928\u093f\u0924 \u092a\u0926)",
      kpiGrand: "Grand Total (\u0915\u0941\u0932 \u092a\u0926)",
      kpiFresh: "Fresh / Remaining (\u0936\u0947\u0937 \u092a\u0926)",
      kpiBacklogSC: "Backlog SC (\u092c\u0948\u0915\u0932\u0949\u0917 SC)",
      kpiBacklogST: "Backlog ST (\u092c\u0948\u0915\u0932\u0949\u0917 ST)",
      kpiPwbd: "PwBD 4% (\u0928\u093f\u0903\u0936\u0915\u094d\u0924\u091c\u0928)",
      kpiSports: "Sportsperson 2% (\u0916\u093f\u0932\u093e\u0921\u093c\u0940)",
      searchLabel: "Search District / S.No. / Alias",
      poolLabel: "Recruitment Pool (\u092d\u0930\u094d\u0924\u0940 \u092a\u094d\u0930\u0915\u093e\u0930)",
      categoryLabel: "Vertical Category (\u0935\u0930\u094d\u0917)",
      subcatLabel: "Sub-Category / Gender / ESM",
      pwbdLabel: "PwBD 4% (\u0928\u093f\u0903\u0936\u0915\u094d\u0924\u091c\u0928) & Sports 2%",
      districtPresetLabel: "District Scope (\u091c\u093f\u0932\u093e \u091a\u092f\u0928)",
      thresholdLabel: "Availability & Thresholds"
    },
    en: {
      pageTitle: "Rajasthan BCI Seat Finder",
      kpiMatching: "Matching Seats",
      kpiGrand: "Grand Total Posts",
      kpiFresh: "Fresh / Remaining Posts",
      kpiBacklogSC: "Backlog SC",
      kpiBacklogST: "Backlog ST",
      kpiPwbd: "PwBD 4% (Current)",
      kpiSports: "Sportsperson 2%",
      searchLabel: "Search District / S.No. / Alias",
      poolLabel: "Recruitment Pool",
      categoryLabel: "Vertical Category",
      subcatLabel: "Sub-Category / Gender / ESM",
      pwbdLabel: "PwBD 4% & Sportsperson 2%",
      districtPresetLabel: "District Scope",
      thresholdLabel: "Availability & Thresholds"
    },
    hi: {
      pageTitle: "\u0930\u093e\u091c\u0938\u094d\u0925\u093e\u0928 \u092c\u0947\u0938\u093f\u0915 \u0915\u092e\u094d\u092a\u094d\u092f\u0942\u091f\u0930 \u0905\u0928\u0941\u0926\u0947\u0936\u0915 \u092a\u0926 \u0935\u093f\u0935\u0930\u0923",
      kpiMatching: "\u091a\u092f\u0928\u093f\u0924 \u092a\u0926",
      kpiGrand: "\u0915\u0941\u0932 \u092a\u0926",
      kpiFresh: "\u0936\u0947\u0937 \u092a\u0926",
      kpiBacklogSC: "\u092c\u0948\u0915\u0932\u0949\u0917 (SC)",
      kpiBacklogST: "\u092c\u0948\u0915\u0932\u0949\u0917 (ST)",
      kpiPwbd: "\u0928\u093f\u0903\u0936\u0915\u094d\u0924\u091c\u0928 4%",
      kpiSports: "\u0909\u0924\u094d\u0915\u0943\u0937\u094d\u091f \u0916\u093f\u0932\u093e\u0921\u093c\u0940 2%",
      searchLabel: "\u091c\u093f\u0932\u093e / \u0915\u094d\u0930.\u0938\u0902. \u0916\u094b\u091c\u0947\u0902",
      poolLabel: "\u092d\u0930\u094d\u0924\u0940 \u092a\u094d\u0930\u0915\u093e\u0930",
      categoryLabel: "\u0935\u0930\u094d\u0917",
      subcatLabel: "\u0909\u092a-\u0935\u0930\u094d\u0917 / \u092e\u0939\u093f\u0932\u093e / \u092d\u0942.\u092a\u0942. \u0938\u0948\u0928\u093f\u0915",
      pwbdLabel: "\u0928\u093f\u0903\u0936\u0915\u094d\u0924\u091c\u0928 4% \u090f\u0935\u0902 \u0916\u093f\u0932\u093e\u0921\u093c\u0940 2%",
      districtPresetLabel: "\u091c\u093f\u0932\u093e \u091a\u092f\u0928",
      thresholdLabel: "\u0928\u094d\u092f\u0942\u0928\u0924\u092e \u092a\u0926 \u0938\u0940\u092e\u093e"
    }
  };

  const state = {
    lang: "bi",
    mode: "custom", // custom | profile
    view: "cards",  // cards | matrix | summary
    search: "",
    pool: "all",    // all | fresh | backlog_all | backlog_sc | backlog_st
    categories: new Set(),
    subcats: new Set(),
    specials: new Set(),
    districtPreset: "all",
    selectedDistricts: new Set(ROSTER_DATA.districts.map((d) => d.district)),
    onlyNonZero: false,
    minMatch: 0,
    minGrand: 0,
    minFresh: 0,
    sort: "match_desc",
    hideZeroCols: false,
    profile: {
      category: "obc",
      gender: "male",
      special: "none",
      includeUR: true,
      includeBacklog: true,
      includeCF: true
    }
  };

  const el = {
    pageTitle: document.getElementById("pageTitle"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    customPane: document.getElementById("customFiltersPane"),
    profilePane: document.getElementById("profileFiltersPane"),
    poolChips: document.getElementById("poolChips"),
    categoryChips: document.getElementById("categoryChips"),
    subcatChips: document.getElementById("subcatChips"),
    specialChips: document.getElementById("specialChips"),
    districtPresetChips: document.getElementById("districtPresetChips"),
    districtCheckList: document.getElementById("districtCheckList"),
    districtPickerSummary: document.getElementById("districtPickerSummary"),
    onlyNonZeroChk: document.getElementById("onlyNonZeroChk"),
    minMatchInput: document.getElementById("minMatchInput"),
    minGrandInput: document.getElementById("minGrandInput"),
    minFreshInput: document.getElementById("minFreshInput"),
    sortSelect: document.getElementById("sortSelect"),
    hideZeroColsChk: document.getElementById("hideZeroColsChk"),
    cardsView: document.getElementById("cardsView"),
    matrixView: document.getElementById("matrixView"),
    matrixScroll: document.getElementById("matrixScroll"),
    summaryView: document.getElementById("summaryView"),
    activeFilterSummary: document.getElementById("activeFilterSummary"),
    activeChipsBar: document.getElementById("activeChipsBar"),
    kpiMatching: document.getElementById("kpiMatching"),
    kpiMatchingSub: document.getElementById("kpiMatchingSub"),
    kpiGrand: document.getElementById("kpiGrand"),
    kpiFresh: document.getElementById("kpiFresh"),
    kpiBacklogSC: document.getElementById("kpiBacklogSC"),
    kpiBacklogST: document.getElementById("kpiBacklogST"),
    kpiPwbd: document.getElementById("kpiPwbd"),
    kpiPwbdSub: document.getElementById("kpiPwbdSub"),
    kpiSports: document.getElementById("kpiSports"),
    profCategory: document.getElementById("profCategory"),
    profGender: document.getElementById("profGender"),
    profSpecial: document.getElementById("profSpecial"),
    profIncludeUR: document.getElementById("profIncludeUR"),
    profIncludeBacklog: document.getElementById("profIncludeBacklog"),
    profIncludeCF: document.getElementById("profIncludeCF"),
    filterDrawer: document.getElementById("filterDrawer"),
    drawerBackdrop: document.getElementById("drawerBackdrop"),
    detailModal: document.getElementById("detailModal"),
    modalTitle: document.getElementById("modalTitle"),
    modalSub: document.getElementById("modalSub"),
    modalBody: document.getElementById("modalBody")
  };

  function fmt(n) {
    return Number(n || 0).toLocaleString("en-IN");
  }

  function tCat(key) {
    const info = CAT_SHORT[key] || { en: key, hi: key };
    if (state.lang === "en") return info.en;
    if (state.lang === "hi") return info.hi;
    return info.en === info.hi ? info.en : info.en + " (" + info.hi + ")";
  }

  function sumSubcatsForFreshCategory(catObj, subcats) {
    if (!subcats || subcats.size === 0) return catObj.total;
    let sum = 0;
    if (subcats.has("gen")) sum += catObj.gen;
    if (subcats.has("female")) {
      sum += catObj.female;
    } else {
      if (subcats.has("femaleGen")) sum += catObj.femaleGen;
      if (subcats.has("widow")) sum += catObj.widow;
      if (subcats.has("divorcee")) sum += catObj.divorcee;
    }
    if (subcats.has("esm")) sum += catObj.esm;
    if (subcats.has("esmCarriedForward")) sum += catObj.esmCarriedForward;
    return sum;
  }

  function sumSubcatsForBacklog(bObj, subcats) {
    if (!subcats || subcats.size === 0) return bObj.total;
    let sum = 0;
    if (subcats.has("gen")) sum += bObj.gen;
    if (subcats.has("female") || subcats.has("femaleGen")) sum += bObj.female;
    if (subcats.has("widow")) sum += bObj.widow;
    if (subcats.has("divorcee")) sum += bObj.divorcee;
    return sum;
  }

  function computeSpecialCount(d, specials) {
    if (!specials || specials.size === 0) return 0;
    let sum = 0;
    const hasCurrAll = specials.has("pwbd_current");
    const hasCfAll = specials.has("pwbd_cf");

    if (hasCurrAll) {
      sum += d.pwbd.currentTotal;
    } else {
      if (specials.has("vi")) sum += d.pwbd.vi;
      if (specials.has("hi")) sum += d.pwbd.hi;
      if (specials.has("ld")) sum += d.pwbd.ld;
      if (specials.has("md")) sum += d.pwbd.md;
    }

    if (hasCfAll) {
      sum += d.pwbd.carriedForwardTotal;
    } else {
      if (specials.has("viCarriedForward")) sum += d.pwbd.viCarriedForward;
      if (specials.has("hiCarriedForward")) sum += d.pwbd.hiCarriedForward;
      if (specials.has("ldCarriedForward")) sum += d.pwbd.ldCarriedForward;
      if (specials.has("mdCarriedForward")) sum += d.pwbd.mdCarriedForward;
    }

    if (specials.has("sports")) sum += d.sports;
    return sum;
  }

  function computeMatch(d) {
    if (state.mode === "profile") {
      return computeProfileMatch(d);
    }

    const hasCats = state.categories.size > 0;
    const hasSubs = state.subcats.size > 0;
    const hasSpec = state.specials.size > 0;
    const specCount = computeSpecialCount(d, state.specials);

    // Compute vertical/pool seat count
    let vertCount = 0;
    const activeCats = hasCats ? Array.from(state.categories) : CATEGORY_KEYS;

    if (state.pool === "all" && !hasCats && !hasSubs) {
      vertCount = d.grandTotal;
    } else {
      if (state.pool === "all" || state.pool === "fresh") {
        for (const c of activeCats) {
          vertCount += sumSubcatsForFreshCategory(d.categories[c], state.subcats);
        }
      }
      if (state.pool === "backlog_all" || state.pool === "backlog_sc") {
        vertCount += sumSubcatsForBacklog(d.backlogSC, state.subcats);
      }
      if (state.pool === "backlog_all" || state.pool === "backlog_st") {
        vertCount += sumSubcatsForBacklog(d.backlogST, state.subcats);
      }
      if (state.pool === "all" && !hasCats && hasSubs) {
        vertCount += sumSubcatsForBacklog(d.backlogSC, state.subcats);
        vertCount += sumSubcatsForBacklog(d.backlogST, state.subcats);
      }
    }

    if (hasSpec && !hasCats && !hasSubs && state.pool === "all") {
      return {
        matching: specCount,
        specialMatch: specCount,
        passedSpecialGate: specCount > 0,
        note: "Horizontal Special Quota"
      };
    }

    if (hasSpec) {
      return {
        matching: vertCount,
        specialMatch: specCount,
        passedSpecialGate: specCount > 0,
        note: "Special quota: " + specCount
      };
    }

    return {
      matching: vertCount,
      specialMatch: 0,
      passedSpecialGate: true,
      note: ""
    };
  }

  function computeProfileMatch(d) {
    const p = state.profile;
    const cat = d.categories[p.category];
    const parts = [];
    let verticalSeats = 0;

    // Own category seats
    if (p.gender === "male") {
      if (cat.gen > 0) parts.push(p.category.toUpperCase() + " Gen: " + cat.gen);
      verticalSeats += cat.gen;
    } else {
      if (cat.gen > 0) parts.push(p.category.toUpperCase() + " Open: " + cat.gen);
      verticalSeats += cat.gen;

      if (p.gender === "femaleGen") {
        if (cat.femaleGen > 0) parts.push(p.category.toUpperCase() + " Fem: " + cat.femaleGen);
        verticalSeats += cat.femaleGen;
      } else if (p.gender === "widow") {
        if (cat.femaleGen > 0) parts.push(p.category.toUpperCase() + " Fem: " + cat.femaleGen);
        if (cat.widow > 0) parts.push(p.category.toUpperCase() + " Widow: " + cat.widow);
        verticalSeats += cat.femaleGen + cat.widow;
      } else if (p.gender === "divorcee") {
        if (cat.femaleGen > 0) parts.push(p.category.toUpperCase() + " Fem: " + cat.femaleGen);
        if (cat.divorcee > 0) parts.push(p.category.toUpperCase() + " Div: " + cat.divorcee);
        verticalSeats += cat.femaleGen + cat.divorcee;
      }
    }

    // Optional UR seats
    if (p.includeUR && p.category !== "ur") {
      const ur = d.categories.ur;
      if (ur.gen > 0) parts.push("UR Open: " + ur.gen);
      verticalSeats += ur.gen;
      if (p.gender === "femaleGen") {
        if (ur.femaleGen > 0) parts.push("UR Fem: " + ur.femaleGen);
        verticalSeats += ur.femaleGen;
      } else if (p.gender === "widow") {
        if (ur.femaleGen > 0) parts.push("UR Fem: " + ur.femaleGen);
        if (ur.widow > 0) parts.push("UR Widow: " + ur.widow);
        verticalSeats += ur.femaleGen + ur.widow;
      } else if (p.gender === "divorcee") {
        if (ur.femaleGen > 0) parts.push("UR Fem: " + ur.femaleGen);
        if (ur.divorcee > 0) parts.push("UR Div: " + ur.divorcee);
        verticalSeats += ur.femaleGen + ur.divorcee;
      }
    }

    // Optional SC/ST Backlog
    if (p.includeBacklog && (p.category === "sc" || p.category === "st")) {
      const b = p.category === "sc" ? d.backlogSC : d.backlogST;
      let bCount = b.gen;
      if (p.gender === "femaleGen") bCount += b.female;
      else if (p.gender === "widow") bCount += b.female + b.widow;
      else if (p.gender === "divorcee") bCount += b.female + b.divorcee;
      if (bCount > 0) parts.push("Backlog " + p.category.toUpperCase() + ": " + bCount);
      verticalSeats += bCount;
    }

    // Horizontal Special Quota
    if (p.special !== "none") {
      let spSeats = 0;
      const spParts = [];
      if (p.special === "esm") {
        spSeats += cat.esm;
        if (cat.esm > 0) spParts.push(p.category.toUpperCase() + " ESM: " + cat.esm);
        if (p.includeCF && cat.esmCarriedForward > 0) {
          spSeats += cat.esmCarriedForward;
          spParts.push(p.category.toUpperCase() + " ESM-CF: " + cat.esmCarriedForward);
        }
        if (p.includeUR && p.category !== "ur") {
          spSeats += d.categories.ur.esm;
          if (d.categories.ur.esm > 0) spParts.push("UR ESM: " + d.categories.ur.esm);
          if (p.includeCF && d.categories.ur.esmCarriedForward > 0) {
            spSeats += d.categories.ur.esmCarriedForward;
            spParts.push("UR ESM-CF: " + d.categories.ur.esmCarriedForward);
          }
        }
      } else if (p.special === "sports") {
        spSeats = d.sports;
        if (d.sports > 0) spParts.push("Sports 2%: " + d.sports);
      } else {
        const cfKey = p.special + "CarriedForward";
        spSeats += d.pwbd[p.special] || 0;
        if (d.pwbd[p.special] > 0) spParts.push(p.special.toUpperCase() + " 1%: " + d.pwbd[p.special]);
        if (p.includeCF && (d.pwbd[cfKey] || 0) > 0) {
          spSeats += d.pwbd[cfKey];
          spParts.push(p.special.toUpperCase() + " CF: " + d.pwbd[cfKey]);
        }
      }
      const note = (spParts.length ? spParts.join(" + ") : "0 quota seats") +
        " | Vertical pool: " + verticalSeats;
      return {
        matching: spSeats,
        specialMatch: spSeats,
        passedSpecialGate: true,
        note: note
      };
    }

    return {
      matching: verticalSeats,
      specialMatch: 0,
      passedSpecialGate: true,
      note: parts.length ? parts.join(" + ") : "0 matching seats"
    };
  }

  function matchesSearch(d, q) {
    if (!q) return true;
    const norm = q.trim().toLowerCase();
    if (!norm) return true;
    if (String(d.sno) === norm) return true;
    if (d.district.toLowerCase().includes(norm)) return true;
    for (const a of d.aliases || []) {
      if (a.toLowerCase().includes(norm)) return true;
    }
    return false;
  }

  function getFilteredRows() {
    const out = [];
    for (const d of ROSTER_DATA.districts) {
      if (!state.selectedDistricts.has(d.district)) continue;
      if (!matchesSearch(d, state.search)) continue;
      if (d.grandTotal < state.minGrand) continue;
      if (d.remainingTotal < state.minFresh) continue;

      const m = computeMatch(d);
      if (state.mode === "custom" && state.specials.size > 0 && !m.passedSpecialGate) continue;
      if (state.onlyNonZero && m.matching <= 0) continue;
      if (m.matching < state.minMatch) continue;

      out.push({ d, m });
    }

    out.sort((a, b) => {
      switch (state.sort) {
        case "match_desc":
          return b.m.matching - a.m.matching || b.d.grandTotal - a.d.grandTotal || a.d.sno - b.d.sno;
        case "match_asc":
          return a.m.matching - b.m.matching || a.d.sno - b.d.sno;
        case "sno_asc":
          return a.d.sno - b.d.sno;
        case "dist_asc":
          return a.d.district.localeCompare(b.d.district);
        case "dist_desc":
          return b.d.district.localeCompare(a.d.district);
        case "grand_desc":
          return b.d.grandTotal - a.d.grandTotal || a.d.sno - b.d.sno;
        case "fresh_desc":
          return b.d.remainingTotal - a.d.remainingTotal || a.d.sno - b.d.sno;
        case "bsc_desc":
          return b.d.backlogSC.total - a.d.backlogSC.total || a.d.sno - b.d.sno;
        case "bst_desc":
          return b.d.backlogST.total - a.d.backlogST.total || a.d.sno - b.d.sno;
        case "pwbd_desc":
          return b.d.pwbd.allTotal - a.d.pwbd.allTotal || a.d.sno - b.d.sno;
        case "sports_desc":
          return b.d.sports - a.d.sports || b.d.grandTotal - a.d.grandTotal;
        default:
          return a.d.sno - b.d.sno;
      }
    });

    return out;
  }

  function sumRecords(items) {
    const acc = {
      matching: 0,
      grandTotal: 0,
      remainingTotal: 0,
      backlogSC: { total: 0, gen: 0, female: 0, widow: 0, divorcee: 0 },
      backlogST: { total: 0, gen: 0, female: 0, widow: 0, divorcee: 0 },
      categories: {},
      pwbd: {
        vi: 0, viCarriedForward: 0,
        hi: 0, hiCarriedForward: 0,
        ld: 0, ldCarriedForward: 0,
        md: 0, mdCarriedForward: 0,
        currentTotal: 0, carriedForwardTotal: 0, allTotal: 0
      },
      sports: 0
    };
    for (const k of CATEGORY_KEYS) {
      acc.categories[k] = { gen: 0, female: 0, total: 0, femaleGen: 0, widow: 0, divorcee: 0, esm: 0, esmCarriedForward: 0 };
    }
    for (const { d, m } of items) {
      acc.matching += m.matching;
      acc.grandTotal += d.grandTotal;
      acc.remainingTotal += d.remainingTotal;
      for (const f of ["total", "gen", "female", "widow", "divorcee"]) {
        acc.backlogSC[f] += d.backlogSC[f];
        acc.backlogST[f] += d.backlogST[f];
      }
      for (const k of CATEGORY_KEYS) {
        for (const f of Object.keys(acc.categories[k])) {
          acc.categories[k][f] += d.categories[k][f];
        }
      }
      for (const f of Object.keys(acc.pwbd)) {
        acc.pwbd[f] += d.pwbd[f];
      }
      acc.sports += d.sports;
    }
    return acc;
  }

  function applyI18n() {
    const dict = I18N[state.lang];
    el.pageTitle.textContent = dict.pageTitle;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const k = node.getAttribute("data-i18n");
      if (dict[k]) node.textContent = dict[k];
    });
  }

  function updateKPIs(items, sums) {
    el.kpiMatching.textContent = fmt(sums.matching);
    el.kpiMatchingSub.textContent = items.length + " of " + ROSTER_DATA.districts.length + " districts";
    el.kpiGrand.textContent = fmt(sums.grandTotal);
    el.kpiFresh.textContent = fmt(sums.remainingTotal);
    el.kpiBacklogSC.textContent = fmt(sums.backlogSC.total);
    el.kpiBacklogST.textContent = fmt(sums.backlogST.total);
    el.kpiPwbd.textContent = fmt(sums.pwbd.currentTotal);
    el.kpiPwbdSub.textContent = "+ " + fmt(sums.pwbd.carriedForwardTotal) + " carried fwd";
    el.kpiSports.textContent = fmt(sums.sports);

    el.activeFilterSummary.textContent =
      "Showing " + items.length + " / " + ROSTER_DATA.districts.length + " districts (" + fmt(sums.matching) + " matching seats)";
  }

  function renderActiveTags() {
    const tags = [];
    if (state.search.trim()) tags.push("Search: \"" + state.search.trim() + "\"");
    if (state.mode === "profile") {
      tags.push("Profile: " + state.profile.category.toUpperCase() + " / " + state.profile.gender + (state.profile.special !== "none" ? " / " + state.profile.special.toUpperCase() : ""));
    } else {
      if (state.pool !== "all") tags.push("Pool: " + state.pool);
      if (state.categories.size) tags.push("Categories: " + Array.from(state.categories).map((c) => c.toUpperCase()).join(", "));
      if (state.subcats.size) tags.push("Sub: " + Array.from(state.subcats).map((s) => SUBCAT_LABELS[s].en).join(", "));
      if (state.specials.size) tags.push("Special: " + Array.from(state.specials).map((s) => SPECIAL_LABELS[s].en).join(", "));
    }
    if (state.selectedDistricts.size < ROSTER_DATA.districts.length) {
      tags.push("Districts: " + state.selectedDistricts.size + " selected");
    }
    if (state.onlyNonZero) tags.push("> 0 matching only");
    if (state.minMatch > 0) tags.push("Match >= " + state.minMatch);
    if (state.minGrand > 0) tags.push("Grand >= " + state.minGrand);
    if (state.minFresh > 0) tags.push("Fresh >= " + state.minFresh);

    if (!tags.length) {
      el.activeChipsBar.hidden = true;
      el.activeChipsBar.innerHTML = "";
      return;
    }
    el.activeChipsBar.hidden = false;
    el.activeChipsBar.innerHTML = tags.map((t) => '<span class="active-tag">' + escapeHtml(t) + "</span>").join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderCards(items) {
    if (!items.length) {
      el.cardsView.innerHTML = '<div class="empty-state">No districts match the current filters. Try clicking "Reset all".</div>';
      return;
    }

    const html = items.map(({ d, m }) => {
      const g = Math.max(d.grandTotal, 1);
      const wBsc = ((d.backlogSC.total / g) * 100).toFixed(1);
      const wBst = ((d.backlogST.total / g) * 100).toFixed(1);
      const wFresh = ((d.remainingTotal / g) * 100).toFixed(1);

      const catPills = CATEGORY_KEYS.map((k) => {
        const val = d.categories[k].total;
        const isHl = (state.mode === "custom" && state.categories.has(k)) ||
          (state.mode === "profile" && (state.profile.category === k || (state.profile.includeUR && k === "ur")));
        return '<div class="cat-mini ' + (val === 0 ? "is-zero " : "") + (isHl ? "is-hl" : "") + '">' +
          "<span>" + k.toUpperCase().slice(0, 3) + "</span><strong>" + val + "</strong></div>";
      }).join("");

      return '<article class="dist-card" data-dist="' + escapeHtml(d.district) + '">' +
        '<div class="card-top">' +
          '<div class="card-title-wrap">' +
            '<span class="card-sno">S.No. #' + d.sno + "</span>" +
            '<h3 class="card-title">' + escapeHtml(d.district) +
              (d.isNewDistrict ? '<span class="new-badge">NEW</span>' : "") +
            "</h3>" +
          "</div>" +
          '<div class="match-pill"><strong>' + fmt(m.matching) + "</strong><span>matching</span></div>" +
        "</div>" +
        '<div class="stack-bar" title="Backlog SC / Backlog ST / Fresh">' +
          '<div class="seg-bsc" style="width:' + wBsc + '%"></div>' +
          '<div class="seg-bst" style="width:' + wBst + '%"></div>' +
          '<div class="seg-fresh" style="width:' + wFresh + '%"></div>' +
        "</div>" +
        '<div class="card-pool-row">' +
          '<div class="pool-box"><strong>' + d.grandTotal + "</strong><span>Total</span></div>" +
          '<div class="pool-box"><strong>' + d.remainingTotal + "</strong><span>Fresh</span></div>" +
          '<div class="pool-box"><strong>' + d.backlogSC.total + "</strong><span>BL SC</span></div>" +
          '<div class="pool-box"><strong>' + d.backlogST.total + "</strong><span>BL ST</span></div>" +
        "</div>" +
        '<div class="cat-pills">' + catPills + "</div>" +
        (m.note ? '<div class="profile-breakdown">' + escapeHtml(m.note) + "</div>" : "") +
        '<div class="card-foot">' +
          "<span>PwBD: " + d.pwbd.currentTotal + " (+ " + d.pwbd.carriedForwardTotal + " CF)</span>" +
          "<span>Sports: " + d.sports + "</span>" +
          "<span>Click for full table &rarr;</span>" +
        "</div>" +
      "</article>";
    }).join("");

    el.cardsView.innerHTML = '<div class="cards-grid">' + html + "</div>";
  }

  function buildMatrixColumns() {
    const cols = [];
    cols.push({ key: "grand", group: "base", label: "\u0915\u0941\u0932 \u092a\u0926 / Total", get: (d) => d.grandTotal, border: true, hl: () => state.mode === "custom" && state.pool === "all" && !state.categories.size && !state.subcats.size && !state.specials.size });

    for (const [bKey, bTitle] of [["backlogSC", "\u092c\u0948\u0915\u0932\u0949\u0917 (SC)"], ["backlogST", "\u092c\u0948\u0915\u0932\u0949\u0917 (ST)"]]) {
      const fields = [
        ["total", "Total"],
        ["gen", "Gen"],
        ["female", "Gen. female"],
        ["widow", "widow"],
        ["divorcee", "divorcee"]
      ];
      fields.forEach(([fk, fl], idx) => {
        cols.push({
          key: bKey + "_" + fk,
          group: bKey,
          groupTitle: bTitle,
          label: fl,
          get: (d) => d[bKey][fk],
          border: idx === fields.length - 1,
          hl: () => {
            if (state.mode !== "custom") return false;
            const pOk = state.pool === "backlog_all" || (bKey === "backlogSC" && state.pool === "backlog_sc") || (bKey === "backlogST" && state.pool === "backlog_st");
            if (!pOk) return false;
            if (!state.subcats.size) return fk === "total";
            if (fk === "gen" && state.subcats.has("gen")) return true;
            if (fk === "female" && (state.subcats.has("female") || state.subcats.has("femaleGen"))) return true;
            if (fk === "widow" && state.subcats.has("widow")) return true;
            if (fk === "divorcee" && state.subcats.has("divorcee")) return true;
            return false;
          }
        });
      });
    }

    cols.push({ key: "rem", group: "rem", label: "\u0936\u0947\u0937 \u092a\u0926 / Fresh", get: (d) => d.remainingTotal, border: true, hl: () => state.mode === "custom" && state.pool === "fresh" && !state.categories.size && !state.subcats.size });

    for (const catMeta of ROSTER_DATA.meta.categories) {
      const cKey = catMeta.key;
      const cTitle = state.lang === "en" ? catMeta.labelEn : catMeta.labelHi;
      const subDefs = [
        ["gen", "\u0938\u093e\u092e\u093e\u0928\u094d\u092f"],
        ["female", "\u092e\u0939\u093f\u0932\u093e (30%)"],
        ["total", "\u092f\u094b\u0917"],
        ["femaleGen", "\u0938\u093e\u092e\u093e\u0928\u094d\u092f \u092e\u0939\u093f\u0932\u093e"],
        ["widow", "\u0935\u093f\u0927\u0935\u093e (08%)"],
        ["divorcee", "\u092a\u0930\u093f\u0924\u094d\u092f\u0915\u094d\u0924\u093e (02%)"],
        ["esm", "\u092d\u0942.\u092a\u0942.\u0938\u0948. 12.5%"],
        ["esmCarriedForward", "\u092d\u0942.\u092a\u0942.\u0938\u0948. (\u0905\u0917\u094d\u0930\u0947\u0937\u093f\u0924)"]
      ];
      subDefs.forEach(([fk, fl], idx) => {
        cols.push({
          key: cKey + "_" + fk,
          group: cKey,
          groupTitle: cTitle,
          label: fl,
          get: (d) => d.categories[cKey][fk],
          border: idx === subDefs.length - 1,
          hl: () => {
            if (state.mode === "profile") {
              const p = state.profile;
              const catOk = p.category === cKey || (p.includeUR && cKey === "ur");
              if (!catOk) return false;
              if (p.special === "esm") return fk === "esm" || (p.includeCF && fk === "esmCarriedForward");
              if (fk === "gen") return true;
              if (p.gender === "femaleGen") return fk === "femaleGen";
              if (p.gender === "widow") return fk === "femaleGen" || fk === "widow";
              if (p.gender === "divorcee") return fk === "femaleGen" || fk === "divorcee";
              return false;
            }
            if (state.pool !== "all" && state.pool !== "fresh") return false;
            const catMatch = !state.categories.size || state.categories.has(cKey);
            if (!catMatch) return false;
            if (!state.subcats.size) return fk === "total";
            return state.subcats.has(fk);
          }
        });
      });
    }

    const pwbdDefs = [
      ["vi", "(\u0905) \u0926\u0943\u0937\u094d\u091f\u093f 1%"],
      ["viCarriedForward", "(\u0905) \u0926\u0943\u0937\u094d\u091f\u093f \u0905\u0917\u094d\u0930\u0947\u0937\u093f\u0924"],
      ["hi", "(\u092c) \u0936\u094d\u0930\u0935\u0923 1%"],
      ["hiCarriedForward", "(\u092c) \u0936\u094d\u0930\u0935\u0923 \u0905\u0917\u094d\u0930\u0947\u0937\u093f\u0924"],
      ["ld", "(\u0938\u0947) \u091a\u0932\u0928 1%"],
      ["ldCarriedForward", "(\u0938\u0947) \u091a\u0932\u0928 \u0905\u0917\u094d\u0930\u0947\u0937\u093f\u0924"],
      ["md", "(\u0926/\u0908) \u092c\u0939\u0941 1%"],
      ["mdCarriedForward", "(\u0926/\u0908) \u092c\u0939\u0941 \u0905\u0917\u094d\u0930\u0947\u0937\u093f\u0924"]
    ];
    pwbdDefs.forEach(([fk, fl], idx) => {
      cols.push({
        key: "pwbd_" + fk,
        group: "pwbd",
        groupTitle: "\u0928\u093f\u0903\u0936\u0915\u094d\u0924\u091c\u0928 \u0915\u0941\u0932 4 \u092a\u094d\u0930\u0924\u093f\u0936\u0924",
        label: fl,
        get: (d) => d.pwbd[fk],
        border: idx === pwbdDefs.length - 1,
        hl: () => {
          if (state.mode === "profile") {
            const sp = state.profile.special;
            return sp === fk || (state.profile.includeCF && fk === sp + "CarriedForward");
          }
          if (state.specials.has(fk)) return true;
          if (state.specials.has("pwbd_current") && !fk.endsWith("CarriedForward")) return true;
          if (state.specials.has("pwbd_cf") && fk.endsWith("CarriedForward")) return true;
          return false;
        }
      });
    });

    cols.push({
      key: "sports",
      group: "sports",
      label: "\u0909\u0924\u094d\u0915\u0943\u0937\u094d\u091f \u0916\u093f\u0932\u093e\u0921\u093c\u0940 2%",
      get: (d) => d.sports,
      border: false,
      hl: () => (state.mode === "profile" ? state.profile.special === "sports" : state.specials.has("sports"))
    });

    return cols;
  }

  const MATRIX_COLS = buildMatrixColumns();

  function renderMatrix(items, sums) {
    const visibleCols = state.hideZeroCols
      ? MATRIX_COLS.filter((c) => items.some(({ d }) => c.get(d) > 0))
      : MATRIX_COLS;

    // Group headers dynamically based on visibleCols
    const groupRuns = [];
    for (const c of visibleCols) {
      const last = groupRuns[groupRuns.length - 1];
      if (last && last.group === c.group) {
        last.span += 1;
      } else {
        groupRuns.push({ group: c.group, title: c.groupTitle || c.label, span: 1, isSingle: !c.groupTitle });
      }
    }

    const row1 = [
      '<th class="sticky-col-1" rowspan="2">\u0915\u094d\u0930.\u0938\u0902.</th>',
      '<th class="sticky-col-2" rowspan="2">\u091c\u093f\u0932\u0947 \u0915\u093e \u0928\u093e\u092e / District</th>',
      '<th rowspan="2">Match</th>'
    ];
    for (const g of groupRuns) {
      if (g.isSingle) {
        row1.push('<th rowspan="2" class="group-border">' + escapeHtml(g.title) + "</th>");
      } else {
        row1.push('<th colspan="' + g.span + '" class="group-border">' + escapeHtml(g.title) + "</th>");
      }
    }

    const row2 = [];
    for (const c of visibleCols) {
      if (c.groupTitle) {
        row2.push('<th class="' + (c.border ? "group-border " : "") + (c.hl() ? "col-hl" : "") + '">' + escapeHtml(c.label) + "</th>");
      }
    }

    const bodyRows = items.map(({ d, m }) => {
      const cells = visibleCols.map((c) => {
        const v = c.get(d);
        const cls = [v === 0 ? "is-zero" : "", c.border ? "group-border" : "", c.hl() ? "col-hl" : ""].filter(Boolean).join(" ");
        return '<td class="' + cls + '">' + v + "</td>";
      }).join("");
      return '<tr data-dist="' + escapeHtml(d.district) + '" style="cursor:pointer">' +
        '<td class="sticky-col-1">' + d.sno + "</td>" +
        '<td class="sticky-col-2">' + escapeHtml(d.district) + "</td>" +
        '<td class="col-hl">' + fmt(m.matching) + "</td>" +
        cells +
      "</tr>";
    }).join("");

    const subCells = visibleCols.map((c) => {
      const v = c.get(sums);
      const cls = [c.border ? "group-border" : "", c.hl() ? "col-hl" : ""].filter(Boolean).join(" ");
      return '<td class="' + cls + '">' + fmt(v) + "</td>";
    }).join("");

    const offCells = visibleCols.map((c) => {
      const v = c.get(ROSTER_DATA.totals);
      const cls = [c.border ? "group-border" : "", c.hl() ? "col-hl" : ""].filter(Boolean).join(" ");
      return '<td class="' + cls + '">' + fmt(v) + "</td>";
    }).join("");

    el.matrixScroll.innerHTML =
      '<table class="roster-table">' +
        '<thead><tr class="hdr-1">' + row1.join("") + '</tr><tr class="hdr-2">' + row2.join("") + "</tr></thead>" +
        "<tbody>" +
          bodyRows +
          '<tr class="row-subtotal"><td class="sticky-col-1">-</td><td class="sticky-col-2">FILTERED (' + items.length + ')</td><td>' + fmt(sums.matching) + "</td>" + subCells + "</tr>" +
          '<tr class="row-official"><td class="sticky-col-1">-</td><td class="sticky-col-2">OFFICIAL TOTAL (37)</td><td>-</td>' + offCells + "</tr>" +
        "</tbody>" +
      "</table>";
  }

  function renderSummary(items, sums) {
    const catRows = ROSTER_DATA.meta.categories.map((c) => {
      const v = sums.categories[c.key];
      const off = ROSTER_DATA.totals.categories[c.key];
      return "<tr>" +
        "<td>" + escapeHtml(tCat(c.key)) + "</td>" +
        "<td>" + fmt(v.gen) + "</td>" +
        "<td>" + fmt(v.femaleGen) + "</td>" +
        "<td>" + fmt(v.widow) + "</td>" +
        "<td>" + fmt(v.divorcee) + "</td>" +
        "<td><strong>" + fmt(v.total) + "</strong> / " + fmt(off.total) + "</td>" +
        "<td>" + fmt(v.esm) + "</td>" +
        "<td>" + fmt(v.esmCarriedForward) + "</td>" +
      "</tr>";
    }).join("");

    const top10 = items.slice(0, 10);
    const maxVal = Math.max(1, ...top10.map((x) => x.m.matching));
    const barsHtml = top10.map(({ d, m }) => {
      const pct = ((m.matching / maxVal) * 100).toFixed(1);
      return '<div class="bar-item">' +
        "<span>" + escapeHtml(d.district) + "</span>" +
        '<div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
        "<strong>" + fmt(m.matching) + "</strong>" +
      "</div>";
    }).join("");

    el.summaryView.innerHTML =
      '<div class="summary-grid">' +
        '<div class="summary-card">' +
          "<h3>Category-Wise Breakdown (Filtered / Official)</h3>" +
          '<table class="sum-table">' +
            "<thead><tr><th>Category</th><th>Gen</th><th>Fem Gen</th><th>Widow</th><th>Div</th><th>Total / Off.</th><th>ESM</th><th>ESM CF</th></tr></thead>" +
            "<tbody>" + catRows +
              '<tr class="sum-total"><td>Fresh Total</td><td>' +
                fmt(CATEGORY_KEYS.reduce((s, k) => s + sums.categories[k].gen, 0)) + "</td><td>" +
                fmt(CATEGORY_KEYS.reduce((s, k) => s + sums.categories[k].femaleGen, 0)) + "</td><td>" +
                fmt(CATEGORY_KEYS.reduce((s, k) => s + sums.categories[k].widow, 0)) + "</td><td>" +
                fmt(CATEGORY_KEYS.reduce((s, k) => s + sums.categories[k].divorcee, 0)) + "</td><td>" +
                fmt(sums.remainingTotal) + " / " + fmt(ROSTER_DATA.totals.remainingTotal) + "</td><td>" +
                fmt(CATEGORY_KEYS.reduce((s, k) => s + sums.categories[k].esm, 0)) + "</td><td>" +
                fmt(CATEGORY_KEYS.reduce((s, k) => s + sums.categories[k].esmCarriedForward, 0)) + "</td></tr>" +
            "</tbody>" +
          "</table>" +
        "</div>" +
        '<div class="summary-card">' +
          "<h3>Top 10 Filtered Districts by Matching Seats</h3>" +
          '<div class="bar-list">' + (barsHtml || '<p class="hint">No matching districts</p>') + "</div>" +
          '<h3 style="margin-top:18px;">Backlog &amp; Horizontal Quotas (Filtered)</h3>' +
          '<table class="sum-table">' +
            "<thead><tr><th>Quota</th><th>Total</th><th>Gen</th><th>Fem</th><th>Widow</th><th>Div</th></tr></thead>" +
            "<tbody>" +
              "<tr><td>Backlog SC</td><td><strong>" + fmt(sums.backlogSC.total) + "</strong></td><td>" + fmt(sums.backlogSC.gen) + "</td><td>" + fmt(sums.backlogSC.female) + "</td><td>" + fmt(sums.backlogSC.widow) + "</td><td>" + fmt(sums.backlogSC.divorcee) + "</td></tr>" +
              "<tr><td>Backlog ST</td><td><strong>" + fmt(sums.backlogST.total) + "</strong></td><td>" + fmt(sums.backlogST.gen) + "</td><td>" + fmt(sums.backlogST.female) + "</td><td>" + fmt(sums.backlogST.widow) + "</td><td>" + fmt(sums.backlogST.divorcee) + "</td></tr>" +
              "<tr><td>PwBD 4% (Curr / CF)</td><td><strong>" + fmt(sums.pwbd.currentTotal) + "</strong> / " + fmt(sums.pwbd.carriedForwardTotal) + "</td><td>VI: " + sums.pwbd.vi + "/" + sums.pwbd.viCarriedForward + "</td><td>HI: " + sums.pwbd.hi + "/" + sums.pwbd.hiCarriedForward + "</td><td>LD: " + sums.pwbd.ld + "/" + sums.pwbd.ldCarriedForward + "</td><td>MD: " + sums.pwbd.md + "/" + sums.pwbd.mdCarriedForward + "</td></tr>" +
              "<tr><td>Sportsperson 2%</td><td colspan=\"5\"><strong>" + fmt(sums.sports) + "</strong> (Official: 19)</td></tr>" +
            "</tbody>" +
          "</table>" +
        "</div>" +
      "</div>";
  }

  function openDistrictModal(distName) {
    const d = ROSTER_DATA.districts.find((x) => x.district === distName);
    if (!d) return;
    const m = computeMatch(d);
    el.modalTitle.textContent = "#" + d.sno + " " + d.district + (d.isNewDistrict ? " (New District)" : "");
    el.modalSub.textContent =
      "Grand Total: " + d.grandTotal + " | Fresh: " + d.remainingTotal +
      " | Backlog SC: " + d.backlogSC.total + " | Backlog ST: " + d.backlogST.total +
      " | Current Filter Match: " + m.matching;

    const catRows = ROSTER_DATA.meta.categories.map((c) => {
      const v = d.categories[c.key];
      return "<tr><td>" + escapeHtml(tCat(c.key)) + "</td><td>" + v.gen + "</td><td>" + v.female + "</td><td><strong>" + v.total + "</strong></td><td>" + v.femaleGen + "</td><td>" + v.widow + "</td><td>" + v.divorcee + "</td><td>" + v.esm + "</td><td>" + v.esmCarriedForward + "</td></tr>";
    }).join("");

    el.modalBody.innerHTML =
      '<table class="sum-table">' +
        "<thead><tr><th>Fresh Category</th><th>Gen</th><th>Fem 30%</th><th>Total</th><th>Fem Gen</th><th>Widow 8%</th><th>Div 2%</th><th>ESM 12.5%</th><th>ESM CF</th></tr></thead>" +
        "<tbody>" + catRows +
          '<tr class="sum-total"><td>Fresh Remaining Total</td><td>-</td><td>-</td><td>' + d.remainingTotal + "</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>" +
        "</tbody>" +
      "</table>" +
      '<table class="sum-table">' +
        "<thead><tr><th>Backlog / Horizontal</th><th>Total</th><th>Gen / VI</th><th>Fem / HI</th><th>Widow / LD</th><th>Div / MD</th></tr></thead>" +
        "<tbody>" +
          "<tr><td>Backlog SC</td><td><strong>" + d.backlogSC.total + "</strong></td><td>" + d.backlogSC.gen + "</td><td>" + d.backlogSC.female + "</td><td>" + d.backlogSC.widow + "</td><td>" + d.backlogSC.divorcee + "</td></tr>" +
          "<tr><td>Backlog ST</td><td><strong>" + d.backlogST.total + "</strong></td><td>" + d.backlogST.gen + "</td><td>" + d.backlogST.female + "</td><td>" + d.backlogST.widow + "</td><td>" + d.backlogST.divorcee + "</td></tr>" +
          "<tr><td>PwBD 1% (Current)</td><td><strong>" + d.pwbd.currentTotal + "</strong></td><td>VI: " + d.pwbd.vi + "</td><td>HI: " + d.pwbd.hi + "</td><td>LD: " + d.pwbd.ld + "</td><td>MD: " + d.pwbd.md + "</td></tr>" +
          "<tr><td>PwBD (Carried Forward)</td><td><strong>" + d.pwbd.carriedForwardTotal + "</strong></td><td>VI: " + d.pwbd.viCarriedForward + "</td><td>HI: " + d.pwbd.hiCarriedForward + "</td><td>LD: " + d.pwbd.ldCarriedForward + "</td><td>MD: " + d.pwbd.mdCarriedForward + "</td></tr>" +
          '<tr><td>Sportsperson 2%</td><td><strong>' + d.sports + '</strong></td><td colspan="4">Horizontal 2% allocation</td></tr>' +
        "</tbody>" +
      "</table>";

    el.detailModal.hidden = false;
  }

  function render() {
    applyI18n();
    const items = getFilteredRows();
    const sums = sumRecords(items);
    updateKPIs(items, sums);
    renderActiveTags();

    el.cardsView.hidden = state.view !== "cards";
    el.matrixView.hidden = state.view !== "matrix";
    el.summaryView.hidden = state.view !== "summary";

    if (state.view === "cards") renderCards(items);
    else if (state.view === "matrix") renderMatrix(items, sums);
    else renderSummary(items, sums);
  }

  function populateDistrictChecklist() {
    el.districtCheckList.innerHTML = ROSTER_DATA.districts.map((d) => {
      const checked = state.selectedDistricts.has(d.district) ? "checked" : "";
      return '<label><span class="d-left"><input type="checkbox" data-dist-chk="' + escapeHtml(d.district) + '" ' + checked + ' /><span>' + d.sno + ". " + escapeHtml(d.district) + '</span></span><span class="d-count">' + d.grandTotal + "</span></label>";
    }).join("");
    updateDistrictSummaryText();
  }

  function updateDistrictSummaryText() {
    const n = state.selectedDistricts.size;
    el.districtPickerSummary.textContent = n === ROSTER_DATA.districts.length
      ? "Pick specific districts (all 37 selected)"
      : "Pick specific districts (" + n + " of 37 selected)";
  }

  function applyDistrictPreset(preset) {
    state.districtPreset = preset;
    const all = ROSTER_DATA.districts;
    let chosen = all;
    if (preset === "new7") chosen = all.filter((d) => d.isNewDistrict);
    else if (preset === "old30") chosen = all.filter((d) => !d.isNewDistrict);
    else if (preset === "hasFresh") chosen = all.filter((d) => d.remainingTotal > 0);
    else if (preset === "hasBacklog") chosen = all.filter((d) => d.backlogSC.total + d.backlogST.total > 0);
    else if (preset === "hasSahariya") chosen = all.filter((d) => d.categories.sahariya.total > 0);

    state.selectedDistricts = new Set(chosen.map((d) => d.district));
    el.districtPresetChips.querySelectorAll(".chip").forEach((b) => b.classList.toggle("is-active", b.dataset.dpreset === preset));
    populateDistrictChecklist();
    render();
  }

  function exportFilteredCsv() {
    const items = getFilteredRows();
    const header = ["SNo", "District", "Matching_Seats", ...MATRIX_COLS.map((c) => c.key)];
    const lines = [header.join(",")];
    for (const { d, m } of items) {
      const vals = [d.sno, '"' + d.district + '"', m.matching, ...MATRIX_COLS.map((c) => c.get(d))];
      lines.push(vals.join(","));
    }
    downloadBlob(lines.join("\n"), "bci_roster_filtered.csv", "text/csv;charset=utf-8");
  }

  function exportFilteredJson() {
    const items = getFilteredRows().map(({ d, m }) => ({ ...d, matchingSeats: m.matching, matchNote: m.note }));
    downloadBlob(JSON.stringify({ meta: ROSTER_DATA.meta, count: items.length, districts: items }, null, 2), "bci_roster_filtered.json", "application/json");
  }

  function downloadBlob(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function resetAllFilters() {
    state.search = "";
    el.searchInput.value = "";
    el.clearSearchBtn.hidden = true;
    state.pool = "all";
    state.categories.clear();
    state.subcats.clear();
    state.specials.clear();
    state.onlyNonZero = false;
    el.onlyNonZeroChk.checked = false;
    state.minMatch = 0;
    state.minGrand = 0;
    state.minFresh = 0;
    el.minMatchInput.value = "0";
    el.minGrandInput.value = "0";
    el.minFreshInput.value = "0";

    el.poolChips.querySelectorAll(".chip").forEach((b) => b.classList.toggle("is-active", b.dataset.pool === "all"));
    el.categoryChips.querySelectorAll(".chip").forEach((b) => b.classList.remove("is-active"));
    el.subcatChips.querySelectorAll(".chip").forEach((b) => b.classList.remove("is-active"));
    el.specialChips.querySelectorAll(".chip").forEach((b) => b.classList.remove("is-active"));

    applyDistrictPreset("all");
  }

  // Event wiring
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("is-active", b === btn));
      render();
    });
  });

  document.querySelectorAll(".mode-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.mode;
      document.querySelectorAll(".mode-tab").forEach((b) => b.classList.toggle("is-active", b === btn));
      el.customPane.hidden = state.mode !== "custom";
      el.profilePane.hidden = state.mode !== "profile";
      render();
    });
  });

  document.querySelectorAll(".view-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.view;
      document.querySelectorAll(".view-tab").forEach((b) => b.classList.toggle("is-active", b === btn));
      render();
    });
  });

  el.searchInput.addEventListener("input", () => {
    state.search = el.searchInput.value;
    el.clearSearchBtn.hidden = !state.search;
    render();
  });

  el.clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    el.searchInput.value = "";
    el.clearSearchBtn.hidden = true;
    render();
  });

  el.poolChips.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-pool]");
    if (!btn) return;
    state.pool = btn.dataset.pool;
    el.poolChips.querySelectorAll(".chip").forEach((b) => b.classList.toggle("is-active", b === btn));
    render();
  });

  function wireToggleChips(container, setObj, attr) {
    container.addEventListener("click", (e) => {
      const btn = e.target.closest("[" + attr + "]");
      if (!btn) return;
      const val = btn.getAttribute(attr);
      if (setObj.has(val)) setObj.delete(val);
      else setObj.add(val);
      btn.classList.toggle("is-active", setObj.has(val));
      render();
    });
  }

  wireToggleChips(el.categoryChips, state.categories, "data-cat");
  wireToggleChips(el.subcatChips, state.subcats, "data-sub");
  wireToggleChips(el.specialChips, state.specials, "data-spec");

  document.getElementById("clearCatsBtn").addEventListener("click", () => {
    state.categories.clear();
    el.categoryChips.querySelectorAll(".chip").forEach((b) => b.classList.remove("is-active"));
    render();
  });
  document.getElementById("clearSubcatsBtn").addEventListener("click", () => {
    state.subcats.clear();
    el.subcatChips.querySelectorAll(".chip").forEach((b) => b.classList.remove("is-active"));
    render();
  });
  document.getElementById("clearSpecialBtn").addEventListener("click", () => {
    state.specials.clear();
    el.specialChips.querySelectorAll(".chip").forEach((b) => b.classList.remove("is-active"));
    render();
  });

  el.districtPresetChips.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-dpreset]");
    if (btn) applyDistrictPreset(btn.dataset.dpreset);
  });

  document.getElementById("clearDistrictsBtn").addEventListener("click", () => applyDistrictPreset("all"));
  document.getElementById("selectAllDistBtn").addEventListener("click", () => applyDistrictPreset("all"));
  document.getElementById("deselectAllDistBtn").addEventListener("click", () => {
    state.selectedDistricts.clear();
    el.districtPresetChips.querySelectorAll(".chip").forEach((b) => b.classList.remove("is-active"));
    populateDistrictChecklist();
    render();
  });

  el.districtCheckList.addEventListener("change", (e) => {
    const chk = e.target.closest("[data-dist-chk]");
    if (!chk) return;
    const dist = chk.getAttribute("data-dist-chk");
    if (chk.checked) state.selectedDistricts.add(dist);
    else state.selectedDistricts.delete(dist);
    el.districtPresetChips.querySelectorAll(".chip").forEach((b) => b.classList.remove("is-active"));
    updateDistrictSummaryText();
    render();
  });

  el.onlyNonZeroChk.addEventListener("change", () => {
    state.onlyNonZero = el.onlyNonZeroChk.checked;
    render();
  });

  el.minMatchInput.addEventListener("input", () => {
    state.minMatch = Math.max(0, Number(el.minMatchInput.value) || 0);
    render();
  });
  el.minGrandInput.addEventListener("input", () => {
    state.minGrand = Math.max(0, Number(el.minGrandInput.value) || 0);
    render();
  });
  el.minFreshInput.addEventListener("input", () => {
    state.minFresh = Math.max(0, Number(el.minFreshInput.value) || 0);
    render();
  });

  el.sortSelect.addEventListener("change", () => {
    state.sort = el.sortSelect.value;
    render();
  });

  el.hideZeroColsChk.addEventListener("change", () => {
    state.hideZeroCols = el.hideZeroColsChk.checked;
    render();
  });

  // Profile mode controls
  el.profCategory.addEventListener("change", () => { state.profile.category = el.profCategory.value; render(); });
  el.profGender.addEventListener("change", () => { state.profile.gender = el.profGender.value; render(); });
  el.profSpecial.addEventListener("change", () => { state.profile.special = el.profSpecial.value; render(); });
  el.profIncludeUR.addEventListener("change", () => { state.profile.includeUR = el.profIncludeUR.checked; render(); });
  el.profIncludeBacklog.addEventListener("change", () => { state.profile.includeBacklog = el.profIncludeBacklog.checked; render(); });
  el.profIncludeCF.addEventListener("change", () => { state.profile.includeCF = el.profIncludeCF.checked; render(); });

  document.getElementById("resetFiltersBtn").addEventListener("click", resetAllFilters);
  document.getElementById("exportCsvBtn").addEventListener("click", exportFilteredCsv);
  document.getElementById("exportJsonBtn").addEventListener("click", exportFilteredJson);
  document.getElementById("printBtn").addEventListener("click", () => window.print());

  // Click card or matrix row to open modal
  function handleDistClick(e) {
    const target = e.target.closest("[data-dist]");
    if (target) openDistrictModal(target.getAttribute("data-dist"));
  }
  el.cardsView.addEventListener("click", handleDistClick);
  el.matrixScroll.addEventListener("click", handleDistClick);

  document.getElementById("modalCloseBtn").addEventListener("click", () => { el.detailModal.hidden = true; });
  document.getElementById("modalBackdrop").addEventListener("click", () => { el.detailModal.hidden = true; });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") el.detailModal.hidden = true;
  });

  // Mobile drawer
  function toggleDrawer(open) {
    el.filterDrawer.classList.toggle("is-open", open);
    el.drawerBackdrop.hidden = !open;
  }
  document.getElementById("mobileFilterBtn").addEventListener("click", () => toggleDrawer(true));
  document.getElementById("closeDrawerBtn").addEventListener("click", () => toggleDrawer(false));
  el.drawerBackdrop.addEventListener("click", () => toggleDrawer(false));

  // Init
  populateDistrictChecklist();
  render();
})();
