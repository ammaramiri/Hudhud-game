'use strict';
/* HUDHUD navigation contract: feet travel only on authored connected floor lanes.
 * All inputs use this graph. Portals are graph endpoints, never building centres.
 * Occluders reuse map pixels through vector clips; their holes stay transparent.
 * Coordinates refer to the 1536 x 1024 world, independent of camera/viewport.
 */
(()=>{
const layouts={
 guests:{nodes:{gate:[73,619],entry:[219,662],center:[375,695],h22:[422,649],left:[465,855],aisle:[545,932],turn:[941,932],right:[1006,858],h23:[1006,726]},edges:[['gate','entry'],['entry','center'],['center','h22'],['center','left'],['left','aisle'],['aisle','turn'],['turn','right'],['right','h23']],arrival:'entry'},
 family:{nodes:{gate:[1440,570],entry:[1270,570],center:[1000,634],gamesCorner:[800,557],guardSpeech:[1145,532],honorParents:[642,519],h19:[1230,716],h21:[725,724]},edges:[['gate','entry'],['entry','center'],['entry','guardSpeech'],['entry','h19'],['center','guardSpeech'],['center','gamesCorner'],['gamesCorner','guardSpeech'],['gamesCorner','honorParents'],['center','h19'],['center','h21'],['gamesCorner','h21']],arrival:'entry'},
 hallway:{nodes:{gate:[768,962],entry:[768,756],middle:[768,465],left:[365,465],right:[1170,465],h01:[768,390],h03:[970,768]},edges:[['gate','entry'],['entry','middle'],['middle','left'],['middle','right'],['middle','h01'],['entry','h03']],arrival:'entry'},
 seasons:{
  nodes:{gate:[137,586],entry:[252,610],west:[343,610],ramadan:[535,593],center:[785,612],east:[1187,612],eidFitr:[1010,600],eidAdha:[345,760],hajj:[1187,760],north:[785,385],south:[785,895]},
  edges:[['gate','entry'],['entry','west'],['west','ramadan'],['ramadan','center'],['center','eidFitr'],['eidFitr','east'],['west','eidAdha'],['east','hajj'],['center','north'],['center','south']]
 },
 world:{nodes:{home:[262,671],south:[595,813],play:[1080,738],gardenFront:[1340,507],garden:[1355,450],school:[1016,291],mosqueJunction:[602,278],mosqueApproach:[490,295],mosque:[490,275],library:[272,437],tree:[453,473],plaza:[762,489]},edges:[['home','south'],['south','play'],['play','gardenFront'],['gardenFront','garden'],['gardenFront','school'],['school','mosqueJunction'],['mosqueJunction','mosqueApproach'],['mosqueApproach','mosque'],['mosqueJunction','library'],['library','tree'],['tree','plaza'],['plaza','gardenFront'],['south','plaza']],arrival:'gardenFront'},
 garden:{nodes:{gate:[770,950],entry:[770,805],lower:[770,680],bottom:[770,515],left:[660,445],upper:[770,370],right:[885,445],orchardTurn:[590,340],orchardFront:[500,295],orchard:[480,220],waterTurn:[1040,375],water:[1285,365],lookoutTurn:[450,640],lookoutSteps:[310,590],lookout:[280,535],sharedTurn:[1080,670],shared:[1135,625]},edges:[['gate','entry'],['entry','lower'],['lower','bottom'],['bottom','left'],['left','upper'],['upper','right'],['right','bottom'],['left','orchardTurn'],['orchardTurn','orchardFront'],['orchardFront','orchard'],['right','waterTurn'],['waterTurn','water'],['lower','lookoutTurn'],['lookoutTurn','lookoutSteps'],['lookoutSteps','lookout'],['lower','sharedTurn'],['sharedTurn','shared']],arrival:'entry'},
 orchard:{nodes:{gate:[770,990],entry:[770,915],gateInside:[770,755],center:[770,710],west:[520,650],g04:[365,705],westBend:[510,575],northwest:[605,430],g01Approach:[510,325],g01:[425,315],northeast:[900,425],g02Front:[1100,355],g02:[1110,310],eastUpper:[965,510],east:[950,650],g03Front:[1040,755],g03:[1210,780]},edges:[['gate','entry'],['entry','gateInside'],['gateInside','center'],['center','west'],['west','g04'],['west','westBend'],['westBend','northwest'],['northwest','g01Approach'],['g01Approach','g01'],['northwest','northeast'],['northeast','g02Front'],['g02Front','g02'],['northeast','eastUpper'],['eastUpper','east'],['east','center'],['east','g03Front'],['g03Front','g03']],arrival:'gateInside'},
 mosque:{nodes:{gate:[770,970],entry:[770,810],doorFront:[770,750],door:[770,655],doorInside:[770,565],center:[770,490],m1:[620,795],m3:[780,360],left:[480,350],wuduBack:[365,350],wuduDoor:[360,435],wuduInside:[355,495],m2:[280,570],right:[1010,450],learnDoor:[1095,500],learnInside:[1140,530],seasonAisle:[1145,418],m5:[1250,414]},edges:[['gate','entry'],['entry','doorFront'],['entry','m1'],['doorFront','door'],['door','doorInside'],['doorInside','center'],['center','m3'],['m3','left'],['left','wuduBack'],['wuduBack','wuduDoor'],['wuduDoor','wuduInside'],['wuduInside','m2'],['center','right'],['right','learnDoor'],['learnDoor','learnInside'],['learnInside','seasonAisle'],['seasonAisle','m5']],arrival:'entry'},
 wudu:{nodes:{gate:[1254,292],entry:[1170,355],gateInside:[1050,416],center:[764,483],m04:[418,433],upper:[765,372],m05:[765,328],right:[993,425],m06:[1195,770],lowerRight:[943,777],rightOpening:[1105,780],lowerLeft:[600,794],leftOpening:[421,799],m08:[315,771],south:[762,695]},edges:[['gate','entry'],['entry','gateInside'],['gateInside','right'],['center','right'],['center','m04'],['center','upper'],['upper','m05'],['center','south'],['south','lowerRight'],['lowerRight','rightOpening'],['rightOpening','m06'],['south','lowerLeft'],['lowerLeft','leftOpening'],['leftOpening','m08']],arrival:'gateInside'}
};

layouts.bathroom={
 nodes:{gate:[768,978],threshold:[768,908],entry:[768,825],aisle:[768,710],h14:[790,900],h15:[1060,730],h16:[735,655]},
 edges:[['gate','threshold'],['threshold','entry'],['threshold','h14'],['entry','aisle'],['aisle','h15'],['aisle','h16']],
 arrival:'entry'
};
layouts.bedroom={"nodes":{"gate":[765,991],"entry":[765,876],"left":[493,851],"h10":[423,632],"h11":[573,603],"right":[1060,856],"h12":[1059,514]},"edges":[["gate","entry"],["entry","left"],["left","h10"],["h10","h11"],["entry","right"],["right","h12"]],"arrival":"entry"};
Object.assign(layouts,{"home": {"nodes": {"gate": [770, 970], "entry": [770, 860], "h1": [770, 775], "hall": [770, 680], "cross": [770, 450], "kitchenFront": [640, 450], "h2": [570, 410], "bedFront": [900, 430], "h3": [900, 365], "washFront": [1130, 435], "h4": [1130, 395], "familyFront": [615, 650], "familyDoor": [557, 650], "h5": [480, 650], "visitFront": [930, 650], "visitDoor": [1015, 650], "h6": [1090, 685]}, "edges": [["gate", "entry"], ["entry", "h1"], ["h1", "hall"], ["hall", "cross"], ["cross", "kitchenFront"], ["kitchenFront", "h2"], ["cross", "bedFront"], ["bedFront", "h3"], ["bedFront", "washFront"], ["washFront", "h4"], ["hall", "familyFront"], ["familyFront", "familyDoor"], ["familyDoor", "h5"], ["hall", "visitFront"], ["visitFront", "visitDoor"], ["visitDoor", "h6"]], "arrival": "entry"}, "kitchen": {"nodes": {"gate": [1390, 940], "entry": [1255, 865], "frontRight": [1175, 900], "frontLeft": [510, 900], "prepTurn": [495, 810], "leftLane": [500, 695], "leftTurn": [450, 550], "leftBack": [510, 430], "back": [860, 425], "shelfTurn": [1160, 430], "rightBack": [1200, 475], "h07": [1220, 620], "rightLane": [1200, 760], "h06": [1160, 790]}, "edges": [["gate", "entry"], ["entry", "frontRight"], ["frontRight", "frontLeft"], ["frontLeft", "prepTurn"], ["prepTurn", "leftLane"], ["leftLane", "leftTurn"], ["leftTurn", "leftBack"], ["leftBack", "back"], ["back", "shelfTurn"], ["shelfTurn", "rightBack"], ["rightBack", "h07"], ["h07", "rightLane"], ["rightLane", "h06"], ["h06", "frontRight"]], "arrival": "entry"}});
// The neighbourhood home portal is at the actual doorstep; the old start stays on the path.
layouts.world.nodes.homeFront=[262,671];layouts.world.nodes.homeStep=[175,680];layouts.world.nodes.home=[160,650];
layouts.world.edges=layouts.world.edges.map(([a,b])=>[a==='home'?'homeFront':a,b==='home'?'homeFront':b]);
layouts.world.edges.push(['homeFront','homeStep'],['homeStep','home']);
// Baselines describe which side of a wall the feet occupy. The silhouette itself
// masks only the overlapping pixels, never fades or hides the entire character.
const masks={
 world:[{id:'garden-arch',line:[[1260,493],[1440,493]],d:'M1260 395 Q1345 355 1440 399 L1440 493 L1400 493 L1400 420 Q1355 393 1318 421 L1318 487 L1260 487 Z'}],
 garden:[{id:'orchard-arbor',line:[[390,265],[565,265]],d:'M391 264 L397 157 Q420 91 478 94 Q530 95 553 150 L557 251 L536 251 L531 151 Q505 116 475 116 Q435 116 418 158 L416 264 Z'},
 {id:'entry-left',line:[[0,910],[690,890]],d:'M0 670 L70 735 L252 795 L531 788 L628 741 L690 740 L690 884 L536 912 L230 906 L0 794 Z'},
 {id:'entry-right',line:[[860,890],[1536,870]],d:'M859 740 L919 740 L1003 770 L1260 804 L1536 710 L1536 880 L1210 913 L918 913 L859 883 Z'}],
 orchard:[{id:'entry-arbor',line:[[615,937],[908,937]],d:'M618 805 Q770 738 907 802 L907 826 L889 826 L889 931 L854 933 L854 821 Q770 788 672 823 L672 931 L637 931 L637 825 L618 825 Z'},
 {id:'vegetable-left-gate',line:[[1018,343],[1064,343]],d:'M1018 278 L1064 283 L1060 342 L1018 330 Z'},
 {id:'vegetable-right-gate',line:[[1175,350],[1227,350]],d:'M1175 275 L1227 287 L1227 350 L1178 334 Z'}],
 mosque:[{id:'main-arch',line:[[470,738],[1082,738]],d:'M470 541 L624 541 L627 515 L715 515 Q773 478 836 515 L927 515 L929 541 L1082 541 L1082 738 L865 738 L865 633 Q853 599 777 573 Q705 600 696 634 L696 738 L470 738 Z'},
 {id:'wudu-arch',line:[[295,468],[439,468]],d:'M295 304 L398 304 L438 400 L438 480 L389 464 L389 388 Q379 361 350 349 Q323 365 325 391 L325 468 L295 468 Z'},
 {id:'wudu-side-wall',line:[[398,420],[514,560]],d:'M398 306 L438 398 L488 409 L527 468 L527 551 L479 559 L438 486 L398 459 Z'},
 {id:'learning-door',line:[[1043,552],[1132,552]],d:'M1053 426 L1112 370 L1149 348 L1149 466 L1120 502 L1118 446 Q1107 418 1091 448 L1077 536 L1043 552 Z'}],
 wudu:[
 {id:'left-divider',line:[[184,470],[520,715]],d:'M183 369 Q337 394 486 531 L520 547 L520 692 L486 715 L459 699 L459 575 Q312 480 183 459 Z'},
 {id:'right-divider',line:[[1012,715],[1303,452]],d:'M1012 547 L1045 526 Q1140 419 1303 357 L1320 382 L1320 452 Q1158 490 1074 578 L1074 695 L1045 715 L1012 694 Z'}]
};
Object.assign(masks,{"home": [{"id": "front-left-wall", "line": [[0, 995], [690, 945]], "d": "M0 736 L60 808 L490 812 L528 704 L567 702 L585 748 L678 755 L691 772 L691 916 L654 927 L530 925 L512 979 L32 979 Z"}, {"id": "front-right-wall", "line": [[850, 945], [1536, 995]], "d": "M850 773 L869 718 L1015 703 L1041 722 L1080 808 L1465 808 L1536 741 L1536 937 L1466 978 L1062 979 L1033 934 L850 916 Z"}, {"id": "family-door-wall", "line": [[510, 710], [590, 630]], "d": "M510 446 Q568 448 590 505 L587 630 L565 634 L565 530 Q551 500 549 543 L549 702 L531 702 L531 510 Z"}, {"id": "visit-door-wall", "line": [[978, 630], [1045, 710]], "d": "M978 502 Q986 457 1033 446 L1045 513 L1035 707 L1011 703 L1010 544 Q1005 501 998 535 L998 635 L981 630 Z"}], "kitchen": [{"id": "front-wall", "line": [[0, 1005], [1310, 970]], "d": "M0 705 L31 900 Q40 925 72 925 L1185 925 Q1223 924 1235 882 L1254 808 Q1263 795 1285 805 L1310 823 L1310 947 L1250 1001 L38 1001 Q15 997 10 965 Z"}, {"id": "door-right-jamb", "line": [[1437, 880], [1536, 825]], "d": "M1437 733 Q1444 710 1470 696 L1536 660 L1536 825 L1490 868 L1464 869 L1441 850 Z"}, {"id": "dining-table", "line": [[550, 845], [1170, 845]], "d": "M626 488 Q615 448 647 434 Q688 416 715 435 L739 475 Q836 451 970 474 L974 449 Q985 418 1028 435 L1073 457 Q1094 471 1086 521 L1068 588 L1103 587 Q1124 582 1112 641 L1090 725 L1078 823 L1063 823 L1057 746 L1024 744 L1011 815 L997 815 L1008 720 Q935 754 874 754 L862 758 Q818 754 813 740 L795 728 L782 806 L768 806 L772 729 L665 729 L656 782 L642 783 L650 709 L621 648 Q609 604 636 586 L652 578 L630 547 Z"}, {"id": "breakfast-table", "line": [[130, 650], [420, 650]], "d": "M139 446 Q137 423 164 413 L193 405 Q210 401 218 427 L233 452 Q312 432 368 455 Q411 473 381 510 L315 533 L309 603 Q340 618 313 634 L268 638 Q249 633 265 618 L271 538 L228 541 L214 605 L201 605 L205 552 L165 538 L157 613 L145 612 L151 535 Z"}, {"id": "crockery-cabinet", "line": [[35, 927], [465, 927]], "d": "M42 693 L459 692 L465 915 L48 922 Z"}]});
Object.assign(layouts,{
 library:{"nodes":{"gate":[770,1000],"entry":[770,784],"hall":[770,676],"upper":[770,540],"l2":[770,460],"west":[590,510],"l1":[505,455],"east":[960,510],"l3":[1040,450],"leftFront":[650,670],"l4":[583,695],"rightFront":[890,670],"l5":[939,695]},"edges":[["gate","entry"],["entry","hall"],["hall","upper"],["upper","l2"],["upper","west"],["west","l1"],["upper","east"],["east","l3"],["hall","leftFront"],["leftFront","l4"],["hall","rightFront"],["rightFront","l5"]],"arrival":"entry"},
 knowledge:{"nodes":{"gate":[1460,743],"entry":[1270,735],"l04":[1240,582],"east":[1285,880],"front":[724,895],"l03":[995,917],"l02":[670,790],"mid":[703,605],"l01":[297,606],"west":[294,690],"leftFront":[390,753],"side":[345,682]},"edges":[["gate","entry"],["entry","east"],["east","l03"],["l03","front"],["front","l02"],["l02","mid"],["entry","l04"],["l01","west"],["l02","leftFront"],["leftFront","side"],["side","west"]],"arrival":"entry"},
 faith:{"nodes":{"gate":[769,980],"entry":[769,813],"shahada":[282,619],"islamPillars":[289,808],"l05":[769,733],"l06":[432,650],"l07":[1140,615],"l08":[1126,798],"l09":[1328,727],"left":[440,742],"right":[1118,713]},"edges":[["gate","entry"],["entry","l05"],["entry","left"],["left","l06"],["l06","shahada"],["shahada","islamPillars"],["islamPillars","left"],["entry","l08"],["l08","l09"],["l09","right"],["right","l07"],["l08","right"],["right","l05"],["l05","left"]],"arrival":"entry"},
 quran:{"nodes":{"gate":[70,760],"entry":[410,748],"recitationSigns":[313,613],"l11":[524,662],"l12":[1140,565],"l10":[1190,797],"west":[510,927],"front":[825,937],"east":[1150,931],"mushafGuide":[481,875],"tajwid":[896,936]},"edges":[["gate","entry"],["entry","l11"],["l11","recitationSigns"],["recitationSigns","entry"],["entry","mushafGuide"],["mushafGuide","west"],["west","front"],["front","tajwid"],["tajwid","east"],["east","l10"],["l10","l12"]],"arrival":"entry"},
 inquiry:{"nodes":{"gate":[1450,752],"entry":[1345,750],"l13":[786,741],"l15":[946,629],"l16":[1105,966],"corner":[1357,630],"top":[788,634],"elbow":[1354,947],"bottom":[769,946]},"edges":[["gate","entry"],["entry","corner"],["corner","l15"],["l15","top"],["top","l13"],["l13","bottom"],["bottom","l16"],["l16","elbow"],["elbow","entry"]],"arrival":"entry"},
 stories:{"nodes":{"gate":[60,688],"entry":[223,752],"l17":[487,929],"l18":[250,627],"l19":[1320,781],"l20":[1097,764],"west":[236,904],"front":[941,926],"l21":[732,927]},"edges":[["gate","entry"],["entry","l18"],["entry","west"],["west","l17"],["l17","l21"],["l21","front"],["front","l20"],["l20","l19"],["front","l19"]],"arrival":"entry"}
});
layouts.world.nodes.libraryFront=[272,437];layouts.world.nodes.library=[220,418];
layouts.world.edges=layouts.world.edges.map(([a,b])=>[a==='library'?'libraryFront':a,b==='library'?'libraryFront':b]);layouts.world.edges.push(['libraryFront','library']);
Object.assign(masks,{
library:[
{id:'entry-arch',line:[[600,976],[945,976]],d:'M600 810 Q606 735 770 695 Q931 735 945 810 L945 976 L909 976 L909 821 Q900 778 770 742 Q642 778 637 821 L637 976 L600 976 Z'},
{id:'front-left',line:[[0,950],[600,980]],d:'M0 700 Q80 790 200 826 L600 826 L600 980 Q180 980 0 850 Z'},
{id:'front-right',line:[[945,980],[1536,950]],d:'M945 826 L1340 826 Q1456 790 1536 700 L1536 850 Q1360 980 945 980 Z'}],
faith:[
{id:'front-left',line:[[0,974],[585,995]],d:'M0 790 Q20 852 100 853 L435 853 Q550 845 583 918 L583 995 L537 995 L537 950 L70 950 Q0 950 0 900 Z'},
{id:'front-right',line:[[952,995],[1536,974]],d:'M952 918 Q983 845 1100 853 L1436 853 Q1516 852 1536 790 L1536 900 Q1536 950 1466 950 L999 950 L999 995 L952 995 Z'}]
});
masks.world.push({id:'library-door-frame',line:[[175,422],[264,422]],d:'M175 350 Q220 320 264 350 L264 422 L241 422 L241 380 Q240 360 220 354 Q201 360 200 380 L200 422 L175 422 Z'});
Object.assign(layouts,{"market": {"nodes": {"gate": [770, 1000], "entry": [770, 830], "center": [770, 540], "west": [535, 450], "q1": [450, 360], "q2": [985, 410], "q3": [400, 770], "east": [990, 740], "q4": [1070, 735]}, "edges": [["gate", "entry"], ["entry", "center"], ["center", "west"], ["west", "q1"], ["center", "q2"], ["entry", "q3"], ["entry", "east"], ["east", "q4"]], "arrival": "entry"}, "giving": {"nodes":{"gate":[365,985],"entry":[425,785],"q11":[389,602],"q12":[588,739],"q13":[815,741],"elbow":[401,695]},"edges":[["gate","entry"],["entry","elbow"],["elbow","q11"],["entry","q12"],["q12","q13"],["elbow","q12"]],"arrival":"entry"}});
Object.assign(masks,{"market": [{"id": "front-left", "line": [[0, 975], [570, 990]], "d": "M0 750 L80 805 L470 850 L470 810 L540 775 L570 815 L570 990 L470 990 L470 940 L80 925 L0 860 Z"}, {"id": "front-right", "line": [[960, 990], [1536, 975]], "d": "M960 820 L1005 775 L1060 815 L1060 850 L1455 805 L1536 750 L1536 860 L1455 925 L1060 940 L1060 990 L960 990 Z"}], "giving": [{"id": "front-wall", "line": [[640, 1005], [1536, 800]], "d": "M640 825 L710 765 L778 825 L778 849 L1260 798 L1370 730 L1536 630 L1536 800 L1330 900 L770 1015 L650 980 Z"}, {"id": "left-post", "line": [[85, 850], [215, 850]], "d": "M85 669 L145 625 L215 669 L215 831 L170 853 L97 826 Z"}]});
Object.assign(layouts,{"school": {"nodes": {"gate": [770, 1005], "entry": [770, 820], "center": [745, 660], "upper": [770, 465], "classFront": [540, 465], "s1": [540, 390], "s2": [710, 725], "left": [480, 650], "s3": [380, 650], "dineFront": [990, 465], "s4": [990, 395], "right": [1050, 720], "s5": [1110, 675]}, "edges": [["gate", "entry"], ["entry", "center"], ["center", "upper"], ["upper", "classFront"], ["classFront", "s1"], ["entry", "s2"], ["center", "left"], ["left", "s3"], ["upper", "dineFront"], ["dineFront", "s4"], ["entry", "right"], ["right", "s5"]], "arrival": "entry"}, "classroom": {"nodes": {"gate": [890, 1005], "entry": [890, 885], "center": [870, 715], "upper": [850, 480], "s03": [850, 405], "s01": [780, 650], "s02": [1000, 615], "s04": [1010, 820]}, "edges": [["gate", "entry"], ["entry", "center"], ["center", "upper"], ["upper", "s03"], ["center", "s01"], ["center", "s02"], ["entry", "s04"]], "arrival": "entry"}});
Object.assign(masks,{"school": [{"id": "front-left-wall", "line": [[0, 930], [600, 930]], "d": "M0 680 L520 720 L520 700 L590 700 L600 910 L530 930 L20 900 Z"}, {"id": "front-right-wall", "line": [[930, 930], [1536, 900]], "d": "M930 700 L1000 700 L1000 720 L1490 680 L1536 750 L1510 900 L930 930 Z"}], "classroom": [{"id": "front-left-wall", "line": [[0, 940], [790, 940]], "d": "M0 825 L745 852 L745 795 L785 795 L790 940 L0 930 Z"}, {"id": "front-right-wall", "line": [[995, 940], [1536, 940]], "d": "M995 795 L1040 795 L1040 852 L1536 852 L1536 940 L995 940 Z"}]});
layouts.world.nodes.schoolFront=layouts.world.nodes.school;layouts.world.nodes.schoolApproach=[965,295];layouts.world.nodes.school=[965,265];layouts.world.edges=layouts.world.edges.map(([a,b])=>[a==='school'?'schoolFront':a,b==='school'?'schoolFront':b]);layouts.world.edges.push(['schoolFront','schoolApproach'],['schoolApproach','school']);
Object.assign(layouts,{"play": {"nodes": {"gate": [740, 1000], "entry": [740, 825], "center": [760, 695], "fork": [775, 620], "p1": [580, 650], "p2": [950, 610]}, "edges": [["gate", "entry"], ["entry", "center"], ["center", "fork"], ["fork", "p1"], ["fork", "p2"]], "arrival": "entry"}, "cooperation": {"nodes": {"gate": [10, 540], "entry": [170, 500], "west": [450, 460], "center": [750, 490], "p07": [540, 425], "east": [950, 470], "p06": [1080, 445], "south": [815, 590], "p05": [660, 540], "p08": [855, 695]}, "edges": [["gate", "entry"], ["entry", "west"], ["west", "center"], ["west", "p07"], ["center", "east"], ["east", "p06"], ["center", "south"], ["south", "p05"], ["south", "p08"]], "arrival": "entry"}});
masks.bathroom=[];
masks.play=[];masks.cooperation=[];
layouts.world.nodes.playFront=layouts.world.nodes.play;layouts.world.nodes.play=[1100,680];layouts.world.edges=layouts.world.edges.map(([a,b])=>[a==='play'?'playFront':a,b==='play'?'playFront':b]);layouts.world.edges.push(['playFront','play']);
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function nearest(map,p){let best=null;map.edges.forEach(([a,b],i)=>{const A=map.nodes[a],B=map.nodes[b],dx=B[0]-A[0],dy=B[1]-A[1],u=Math.max(0,Math.min(1,((p[0]-A[0])*dx+(p[1]-A[1])*dy)/(dx*dx+dy*dy))),q=[A[0]+u*dx,A[1]+u*dy],d=dist(q,p);if(!best||d<best.d)best={a,b,p:q,d,i};});return best;}
function path(map,from,to){const s=nearest(map,from),e=nearest(map,to);if(!s||!e)return[];const nodes={...map.nodes,S:s.p,T:e.p},adj=Object.fromEntries(Object.keys(nodes).map(k=>[k,[]]));const link=(a,b)=>{const d=dist(nodes[a],nodes[b]);adj[a].push([b,d]);adj[b].push([a,d]);};map.edges.forEach(([a,b])=>link(a,b));link('S',s.a);link('S',s.b);link('T',e.a);link('T',e.b);if(s.i===e.i)link('S','T');const ds={S:0},prev={},q=new Set(Object.keys(nodes));while(q.size){let u=null;for(const k of q)if(u===null||(ds[k]??Infinity)<(ds[u]??Infinity))u=k;if(!Number.isFinite(ds[u]))return[];q.delete(u);if(u==='T')break;for(const[v,d]of adj[u])if(ds[u]+d<(ds[v]??Infinity)){ds[v]=ds[u]+d;prev[v]=u;}}const out=[];let u='T';while(u!=='S'){if(!u)return[];out.unshift([...nodes[u]]);u=prev[u];}return out;}
function behind(mask,p){const[a,b]=mask.line;const y=a[1]+(b[1]-a[1])*(p[0]-a[0])/(b[0]-a[0]);return p[1]<y;}
// Foreground edges hide only the part of the walker behind the furniture.
masks.guests=[];
masks.inquiry=[{id:'letter',line:[[850,872],[1277,872]],d:'M850 782 Q855 693 1090 691 L1094 655 Q1096 628 1112 628 L1209 628 Q1231 628 1231 653 L1233 716 Q1276 732 1276 775 L1260 921 879 921 Z'}];
// Planned lesson markers share existing walkable lanes.
function addLaneStop(area, from, to, stop, fraction) {
 const layout=layouts[area];
 const a=layout.nodes[from],b=layout.nodes[to];
 layout.nodes[stop]=a.map((value,index)=>value+(b[index]-value)*fraction);
 const edge=layout.edges.findIndex(([left,right])=>left===from&&right===to);
 if(edge<0) throw Error('Missing floor lane: '+area);
 layout.edges.splice(edge,1,[from,stop],[stop,to]);
}
addLaneStop('wudu','center','south','m32',.64);
addLaneStop('school','left','s3','truthfulWitness',.52);
addLaneStop('school','entry','s2','stopBullying',.43);
addLaneStop('market','center','q2','honestTrade',.51);
layouts.market.nodes.wealthZakat=[770,685];
layouts.market.edges=layouts.market.edges.filter(([a,b])=>a!=='entry'||b!=='center');
layouts.market.edges.push(['entry','wealthZakat'],['wealthZakat','center']);
function configure(maps){for(const[name,map]of Object.entries(maps)){if(!layouts[name])throw Error('Missing navigation layout: '+name);Object.assign(map,layouts[name]);for(const[a,b]of map.edges)if(!map.nodes[a]||!map.nodes[b]||dist(map.nodes[a],map.nodes[b])<.01)throw Error('Invalid floor lane: '+name);}}
// Keep feet on the open floor above the guest wall and inside the kitchen jamb.
Object.assign(layouts.home.nodes,{cross:[770,410],kitchenFront:[643,413],h2:[564,391],bedFront:[901,399],h3:[900,366],washFront:[1130,379],h4:[1168,368],h5:[484,652],h6:[1110,693]});
Object.assign(layouts.kitchen.nodes,{entry:[1368,861],frontRight:[1174,891],frontLeft:[539,891],prepTurn:[533,804],leftLane:[509,698],back:[855,419],h07:[1210,607],rightLane:[1186,754]});
layouts.kitchen.nodes.jamb=[1355,771];
layouts.kitchen.nodes.pass=[1240,768];
layouts.kitchen.edges=layouts.kitchen.edges.filter(([a,b])=>a!=='entry'||b!=='frontRight');
layouts.kitchen.edges.push(['entry','jamb'],['jamb','pass'],['pass','rightLane']);
layouts.bedroom.nodes.h11=[570,686];
layouts.knowledge.nodes.leftFront=[419,782];
masks.home.push({id:'guest-back',line:[[1018,481],[1500,481]],d:'M1018 438 Q1028 425 1050 425 L1309 425 L1333 405 L1490 405 L1490 476 L1056 476 Z'});
function depthScale(scene,y){
 const depth=Math.max(0,Math.min(1,y/1024));
 return scene==='world'?.40+.35*depth:.48+.44*depth;
}
window.HUDHUDNavigation={version:2,layouts,masks,nearest,path,behind,configure,depthScale};
})();


