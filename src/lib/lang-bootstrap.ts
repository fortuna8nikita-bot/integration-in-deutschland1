import { LANG_STORAGE_KEY, LANG_STORAGE_KEY_LEGACY } from "@/lib/i18n";

/**
 * Runs in <head> before first paint.
 * A locale prefix wins. A bare path (including "/") jumps to the saved language
 * so stored Arabic is RTL on the first frame, without an LTR flash.
 */
export const LANG_BOOTSTRAP_SCRIPT = `(function(){try{var a=["de","en","ru","uk","ar"];var path=location.pathname||"/";var m=path.match(/^\\/(de|en|ru|uk|ar)(?=\\/|$)/);var v=m?m[1]:null;if(!v){try{v=localStorage.getItem(${JSON.stringify(LANG_STORAGE_KEY)})||localStorage.getItem(${JSON.stringify(LANG_STORAGE_KEY_LEGACY)});}catch(e){}if(!v||a.indexOf(v)===-1)v="de";var rest=path==="/"?"":path;location.replace("/"+v+rest+location.search+location.hash);return;}var e=document.documentElement;e.lang=v;e.dir=v==="ar"?"rtl":"ltr";}catch(t){}})();`;
