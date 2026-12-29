const hot=window.claude?.hot;
hot?.snapshot(()=>{if(F)readF();return{V,K,F,demo:!!DEMO}});
const boot=d=>{if(d?.V)Object.assign(V,d.V);if(d?.K)K=d.K;if(d?.demo){const v=V.v;demo();V.v=v}render();if(d?.F){F=d.F;drawF();dlg.showModal()}};
hot?.ready?hot.ready(boot):boot(hot?.data);
