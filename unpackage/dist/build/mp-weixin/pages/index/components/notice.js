(global["webpackJsonp"]=global["webpackJsonp"]||[]).push([["pages/index/components/notice"],{4572:function(t,n,e){"use strict";e.r(n);var u=e("870b"),a=e.n(u);for(var c in u)["default"].indexOf(c)<0&&function(t){e.d(n,t,(function(){return u[t]}))}(c);n["default"]=a.a},"6abf":function(t,n,e){"use strict";var u=e("8724"),a=e.n(u);a.a},"870b":function(t,n,e){"use strict";(function(t){var u=e("4ea4");Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var a=u(e("3d6a")),c={name:"notice",props:{item:{type:Object,default:function(){return{}}},domain:{type:String,default:""},menuMap:{type:Array,default:function(){return[]}}},computed:{noticeIcon:function(){return(0,a.default)(this.item.icon||"/static/diy/notice.png")}},methods:{navTo:function(n){-1!=this.menuMap.indexOf(n)?t.switchTab({url:n}):t.navigateTo({url:n})}}};n.default=c}).call(this,e("543d")["default"])},8724:function(t,n,e){},acce:function(t,n,e){"use strict";var u;e.d(n,"b",(function(){return a})),e.d(n,"c",(function(){return c})),e.d(n,"a",(function(){return u}));var a=function(){var t=this,n=t.$createElement;t._self._c},c=[]},d415:function(t,n,e){"use strict";e.r(n);var u=e("acce"),a=e("4572");for(var c in a)["default"].indexOf(c)<0&&function(t){e.d(n,t,(function(){return a[t]}))}(c);e("6abf");var i,r=e("f0c5"),o=Object(r["a"])(a["default"],u["b"],u["c"],!1,null,"08d4d1e2",null,!1,u["a"],i);n["default"]=o.exports}}]);
;(global["webpackJsonp"] = global["webpackJsonp"] || []).push([
    'pages/index/components/notice-create-component',
    {
        'pages/index/components/notice-create-component':(function(module, exports, __webpack_require__){
            __webpack_require__('543d')['createComponent'](__webpack_require__("d415"))
        })
    },
    [['pages/index/components/notice-create-component']]
]);
