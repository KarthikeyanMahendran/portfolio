import { storageKeys } from '@/content/site';

/**
 * Runs before first paint (inlined in <head>): applies theme, Recruiter Mode and
 * boot-sequence state to <html> so the first frame is already correct.
 */
export const prePaintScript = `(function(){try{var d=document.documentElement,l=localStorage,s=sessionStorage;d.dataset.theme=l.getItem('${storageKeys.theme}')==='light'?'light':'dark';d.dataset.recruiter=l.getItem('${storageKeys.recruiter}')==='1'?'true':'false';var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;d.dataset.boot=(s.getItem('${storageKeys.booted}')||r||d.dataset.recruiter==='true')?'done':'pending';}catch(e){document.documentElement.dataset.boot='done';}})();`;
