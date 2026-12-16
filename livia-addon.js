/* Página da vendedora Lívia (Kit Gerente · app da Katiúscia) · add-on v2
   Entra sozinho no app depois que ele abre: cria o estilo, a tela #livia e o botão Lívia.
   Não lê nem muda o app cifrado; os dados da Lívia ficam só neste aparelho. */
(function(){
'use strict';
function montar(){
 if(document.getElementById('livia'))return;
 if(!document.getElementById('livia-css')){const st=document.createElement('style');st.id='livia-css';st.textContent="\n/* Página da vendedora Lívia (Kit Gerente · app da Katiúscia) */\n#livia{--bg:#100e17;--txt:#f4eef8;--sub:#b8a9cc;--acc:#dfbf88;--acc2:#b69be8;--acc-txt:#1d1406;--glass:rgba(255,255,255,.05);--glass2:rgba(255,255,255,.08);--borda:rgba(255,255,255,.12);--sombra:0 18px 40px -24px #000;--serif:\"Iowan Old Style\",\"Palatino Linotype\",Georgia,serif;all:revert;box-sizing:border-box;position:fixed!important;inset:0!important;z-index:2100!important;display:none!important;overflow-x:hidden!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;margin:0!important;padding:0!important;width:auto!important;height:auto!important;transform:none!important;background:radial-gradient(ellipse at 50% -10%,#2e2140 0,#100e17 55%) fixed!important;color:var(--txt);font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,sans-serif;font-size:16px;line-height:1.45;text-align:left;letter-spacing:normal;text-transform:none}\n#livia.on{display:block!important}\n#livia :where(:not(svg,svg *)),#livia :where(:not(svg,svg *))::before,#livia :where(:not(svg,svg *))::after{all:revert}\n#livia [hidden]{display:none!important}\n#livia *{box-sizing:border-box}\n#livia .ltx-in{max-width:560px;margin:0 auto;padding:max(14px,env(safe-area-inset-top)) 18px calc(40px + env(safe-area-inset-bottom))}\n#livia .ltx-top{display:flex;align-items:center;justify-content:space-between;gap:10px;position:sticky;top:0;z-index:3;padding:8px 0}\n#livia .ltx-top::before{content:\"\";position:absolute;top:0;bottom:0;left:calc(50% - 50vw);right:calc(50% - 50vw);background:linear-gradient(180deg,#100e17 70%,rgba(16,14,23,0));z-index:-1;pointer-events:none}\n#livia .ltx-x{display:inline-flex;align-items:center;gap:6px;min-height:48px;padding:0 16px;border-radius:14px;border:0;background:#4a4458;color:#fff;font:800 17px system-ui;cursor:pointer}\n#livia .ltx-marca{font:700 10.5px ui-monospace,monospace;letter-spacing:.2em;color:var(--acc)}\n#livia .i{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}\n#livia .tit{font:500 32px/1.1 var(--serif);margin:12px 0 4px;color:var(--acc)}\n#livia .sub{color:var(--sub);font-size:15px;margin:0}\n#livia .sec{margin-top:20px}\n#livia .sec h3{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 10px;font-size:12px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:var(--sub)}\n#livia .vidro{background:var(--glass);border:1px solid var(--borda);border-radius:20px;box-shadow:var(--sombra)}\n#livia .cartao{padding:16px}\n#livia .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:56px;padding:0 18px;border-radius:14px;border:1px solid var(--borda);background:var(--glass2);font:800 17px system-ui;color:var(--txt);text-decoration:none;text-align:center;cursor:pointer}\n#livia .btn.p{border:0;background:linear-gradient(135deg,#ecd3a3,#c9a464);color:#1d1406}\n#livia .btn.peq{min-height:50px;padding:0 14px;font-size:17px;border-radius:12px}\n#livia .btn.verde{background:#1f9d55;color:#fff;border:0}\n#livia .btn.azul{background:#2f6fe0;color:#fff;border:0}\n#livia .btn.cinza{background:#4a4458;color:#fff;border:0}\n#livia .btn .i{width:22px;height:22px;stroke-width:2.4}\n#livia .btn.cheio{width:100%}\n#livia .btn:disabled{opacity:.35;cursor:default}\n#livia .tag{display:inline-block;font:800 10.5px system-ui;letter-spacing:.14em;text-transform:uppercase;padding:4px 8px;border-radius:8px;border:1px solid var(--acc);color:var(--acc);vertical-align:middle}\n#livia .aviso{display:flex;gap:10px;align-items:flex-start;margin-top:12px;padding:10px 12px;border-radius:14px;background:rgba(223,191,136,.08);border:1px solid rgba(223,191,136,.3);color:var(--txt);font-size:13.5px}\n#livia .aviso .i{color:var(--acc);width:18px;height:18px;margin-top:1px}\n#livia .lembrete{display:flex;gap:12px;align-items:flex-start;padding:14px 16px}\n#livia .lembrete .i{color:var(--acc);margin-top:2px}\n#livia .lembrete b{display:block;margin-bottom:2px}\n#livia .lembrete span{color:var(--sub);font-size:14px}\n#livia .info p{margin:0;font-size:17px;line-height:1.5}\n#livia .comb{display:grid;grid-template-columns:1fr auto;gap:0;margin:0}\n#livia .comb dt,#livia .comb dd{margin:0;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.07);font-size:14.5px}\n#livia .comb dt{color:var(--sub)}\n#livia .comb dd{text-align:right;font-weight:700}\n#livia .comb dd.vazio{color:var(--sub);font-weight:500;font-style:italic}\n#livia .comb dt:nth-last-child(2),#livia .comb dd:last-child{border-bottom:0}\n#livia .semana{display:grid;grid-template-columns:48px 1fr 48px;align-items:center;gap:10px;padding:8px}\n#livia .semana .meio{text-align:center}\n#livia .semana .meio b{display:block;font:500 19px var(--serif);color:var(--txt)}\n#livia .semana .meio span{font-size:12.5px;color:var(--sub)}\n#livia .seta{width:48px;height:48px;border-radius:12px;border:1px solid var(--borda);background:var(--glass2);color:var(--txt);display:flex;align-items:center;justify-content:center;cursor:pointer}\n#livia .seta:disabled{opacity:.3;cursor:default}\n#livia .dias{display:flex;flex-direction:column;gap:8px}\n#livia .dia{display:grid;grid-template-columns:56px 1fr auto;align-items:center;gap:10px;width:100%;min-height:64px;padding:10px 12px;text-align:left;border-radius:16px;border:1px solid var(--borda);background:var(--glass);color:var(--txt);font:inherit;cursor:pointer}\n#livia .dia:disabled{cursor:default;opacity:.45}\n#livia .dia .d{display:flex;flex-direction:column;align-items:flex-start}\n#livia .dia .d b{font:800 12px system-ui;letter-spacing:.12em;text-transform:uppercase;color:var(--sub)}\n#livia .dia .d span{font:500 20px var(--serif);color:var(--txt)}\n#livia .dia .m{min-width:0}\n#livia .dia .m .h{font-weight:700;font-size:17px}\n#livia .dia .m .s{font-size:15px;color:var(--sub);margin-top:2px}\n#livia .nw{white-space:nowrap}\n#livia .dia .m .chips{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}\n#livia .chip{font:700 11px system-ui;padding:3px 7px;border-radius:7px;background:rgba(255,255,255,.07);color:var(--sub)}\n#livia .chip.on{background:rgba(223,191,136,.14);color:var(--acc)}\n#livia .dia .v{text-align:right;font-weight:800;font-size:17px;white-space:nowrap}\n#livia .dia .v small{display:block;font-weight:600;font-size:11px;color:var(--sub)}\n#livia .dia.folga .m .h{color:var(--sub);font-weight:600}\n#livia .dia.feriado{border-color:rgba(223,191,136,.45)}\n#livia .fer{color:var(--acc);font-weight:700}\n#livia .res{width:100%;border-collapse:collapse;font-size:17px}\n#livia .res td{padding:9px 0;border-bottom:1px solid rgba(255,255,255,.07);vertical-align:top}\n#livia .res td:last-child{text-align:right;font-weight:700;white-space:nowrap;padding-left:10px}\n#livia .res td small{display:block;color:var(--sub);font-size:14px;margin-top:2px}\n#livia .res tr.tot td{font-size:18px;border-bottom:1px solid var(--borda);padding-top:12px}\n#livia .res tr.rec td{font:500 22px var(--serif);color:var(--acc);border-bottom:0;padding-top:12px}\n#livia .res tr.rec td:first-child{font:800 13px system-ui;letter-spacing:.14em;text-transform:uppercase;vertical-align:middle}\n#livia .adi{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}\n#livia .adi label{display:block;font-size:17px;color:var(--sub);margin-bottom:4px}\n#livia input,#livia select{width:100%;min-height:52px;border-radius:14px;border:1px solid var(--borda);background:var(--glass2);color:var(--txt);font:600 18px system-ui;padding:0 12px;color-scheme:dark}\n#livia input.erro,#livia input.erro:focus{border-color:#e39a9a;box-shadow:0 0 0 1px #e39a9a;outline:1px solid #e39a9a}\n#livia .erro-msg{margin:8px 0 0;font-size:16px;color:#f0b3b3}\n#livia .copia{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}\n@media (max-width:520px){#livia .copia{grid-template-columns:1fr}}\n#livia .pe{margin-top:16px;font-size:12.5px;color:var(--sub);text-align:center}\n#livia #lv-dlg{--txt:#f4eef8;--sub:#b8a9cc;--acc:#dfbf88;--glass:rgba(255,255,255,.05);--glass2:rgba(255,255,255,.08);--borda:rgba(255,255,255,.12);--serif:\"Iowan Old Style\",\"Palatino Linotype\",Georgia,serif;border:1px solid var(--borda);border-radius:24px 24px 0 0;padding:20px 18px calc(18px + env(safe-area-inset-bottom));margin:auto auto 0;width:min(100vw,560px);max-width:100vw;max-height:92vh;overflow:auto;background:#1a1624;color:var(--txt);font-family:-apple-system,system-ui,sans-serif}\n#livia #lv-dlg::backdrop{background:rgba(5,4,9,.6);backdrop-filter:blur(4px)}\n#livia #lv-dlg h3{margin:0 0 4px;font:500 24px var(--serif);color:var(--acc)}\n#livia #lv-dlg .sub{color:var(--sub);font-size:16px;margin:0 0 10px}\n#livia #lv-dlg .g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 10px;align-items:end}\n#livia #lv-dlg .g input{min-width:0;padding:0 10px}\n#livia #lv-dlg .g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n#livia #lv-dlg label.c{display:block;font-size:17px;font-weight:700;color:#fff;margin:14px 0 6px}\n#livia #lv-dlg .calc{margin-top:10px;font-size:17px;color:#e6dcf2}\n#livia #lv-dlg .calc b{color:var(--txt)}\n#livia #lv-dlg p.dica-ch{margin:16px 0 2px;font-size:17px;color:#e6dcf2;line-height:1.35}\n#livia .nv{padding:12px 0;border-bottom:1px solid rgba(255,255,255,.1)}\n#livia .nv .q{font:700 19px/1.25 system-ui;color:#fff}\n#livia .nv .q small{display:block;font:500 16px system-ui;color:#cbbfdc;margin-top:2px}\n#livia .nv .lin{display:flex;align-items:center;gap:10px;margin-top:10px}\n#livia .nv .val{display:flex;align-items:center;gap:6px;margin-left:auto;font:700 17px system-ui;color:#e6dcf2}\n#livia .nv .val input{width:104px;min-height:52px;padding:0 10px;font:700 19px system-ui;text-align:right;color:#fff;background:#2a2438;border:2px solid #6f6390}\n#livia .nv .val input:disabled{opacity:.35}\n#livia .ch{position:relative;display:inline-flex;align-items:center;gap:12px;min-height:52px;cursor:pointer;font:800 17px system-ui;letter-spacing:.04em}\n#livia .ch input{position:absolute;inset:0;width:100%;height:100%;min-height:0;margin:0;padding:0;opacity:0;cursor:pointer;z-index:1;appearance:none;-webkit-appearance:none;border:0;background:none}\n#livia .ch b{position:relative;width:64px;height:36px;border-radius:36px;background:#6b6578;flex:none;transition:background .2s}\n#livia .ch b::after{content:\"\";position:absolute;top:4px;left:4px;width:28px;height:28px;border-radius:50%;background:#fff;transition:left .2s;box-shadow:0 1px 3px rgba(0,0,0,.4)}\n#livia .ch input:checked~b{background:#1f9d55}\n#livia .ch input:checked~b::after{left:32px}\n#livia .ch input:focus-visible~b{outline:3px solid #fff;outline-offset:2px}\n#livia .ch .est{color:#cfc6de;min-width:118px}\n#livia .ch input:checked~.est{color:#5fe08f}\n#livia .ch .est .on{display:none}\n#livia .ch input:checked~.est .on{display:inline}\n#livia .ch input:checked~.est .off{display:none}\n#livia .dlg-acoes{display:flex;gap:10px;margin-top:20px}\n#livia .dlg-acoes .btn{flex:1;min-height:58px;font-size:17px}\n#livia .folgabox{margin-top:10px}\n#livia #lv-folha{position:fixed;inset:0;z-index:50;background:#3a3446;overflow-y:auto;overflow-x:hidden;display:none}\n#livia .a4wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;padding:0 8px}\n#livia #lv-folha .dica{margin:10px 12px 0;color:#f4eef8;font:600 16px system-ui;text-align:center}\n@media (min-width:860px){#livia #lv-folha .dica{display:none}}\n#livia #lv-folha.on{display:block}\n#livia #lv-folha .barra{position:sticky;top:0;z-index:2;display:flex;gap:8px;align-items:center;justify-content:space-between;padding:10px 12px;background:#100e17;border-bottom:1px solid rgba(255,255,255,.12);flex-wrap:wrap;--txt:#f4eef8;--borda:rgba(255,255,255,.12);--glass2:rgba(255,255,255,.08)}\n#livia #lv-folha .barra .acoes{display:flex;gap:8px}\n#livia #lv-folha .barra .btn{min-height:50px}\n#livia .a4{background:#fff;color:#111;width:210mm;min-height:297mm;margin:12px auto 30px;padding:14mm 13mm;font:11px/1.35 Arial,Helvetica,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.4)}\n#livia .a4 .cab{display:flex;justify-content:space-between;gap:10px;border-bottom:2px solid #111;padding-bottom:8px}\n#livia .a4 .cab b{font-size:13px}\n#livia .a4 h1{font-size:16px;margin:12px 0 2px}\n#livia .a4 .s{color:#444;margin:0 0 10px}\n#livia .a4 table{width:100%;border-collapse:collapse;margin-top:6px}\n#livia .a4 th,#livia .a4 td{border:1px solid #999;padding:4px 5px;text-align:center}\n#livia .a4 th{background:#eee;font-size:9.5px}\n#livia .a4 td.l{text-align:left}\n#livia .a4 td.r{text-align:right}\n#livia .a4 h2{font-size:13px;margin:14px 0 4px;text-transform:uppercase;letter-spacing:.04em}\n#livia .a4 .rs td{border:0;border-bottom:1px solid #ccc;text-align:left}\n#livia .a4 .rs td:last-child{text-align:right;white-space:nowrap}\n#livia .a4 .rs tr.t td{font-weight:700;border-bottom:1.5px solid #111}\n#livia .a4 .ass{display:grid;grid-template-columns:1fr 1fr;gap:30px;margin-top:100px}\n#livia .a4 .ass div{border-top:1px solid #111;padding-top:4px;text-align:center}\n#livia .a4 .loc{margin-top:40px}\n#livia .a4 .ex{color:#a00;font-weight:700}\n#livia .a4 .obs{font-size:10.5px;color:#444;margin-top:8px}\n@media (min-width:900px){#livia .ltx-in{max-width:620px}}\n#livia-fab{all:revert;position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:1500;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;margin:0;border-radius:22px;border:1px solid rgba(255,255,255,.18);background:rgba(16,14,23,.86);color:#f4eef8;font:700 13px/1 -apple-system,system-ui,sans-serif;box-shadow:0 10px 24px -12px rgba(0,0,0,.6);cursor:pointer;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}\n#livia-fab svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n#livia-fab::before,#livia-fab::after{content:none}\n@media print{html.livia-folha,html.livia-folha body{background:#fff!important;overflow:visible!important;height:auto!important;min-height:0!important}html.livia-folha body{font-size:0!important;line-height:0!important;color:transparent!important}html.livia-folha body>*:not(#livia){display:none!important}html.livia-folha #livia{position:static!important;display:block!important;overflow:visible!important;background:#fff!important;inset:auto!important;z-index:auto!important}html.livia-folha #livia .ltx-in,html.livia-folha #livia #lv-dlg,html.livia-folha #livia #lv-folha .barra,html.livia-folha #livia #lv-folha .dica{display:none!important}html.livia-folha #livia #lv-folha{position:static!important;display:block!important;background:#fff!important;overflow:visible!important}html.livia-folha #livia .a4wrap{overflow:visible;padding:0}html.livia-folha #livia .a4{margin:0;box-shadow:none;width:210mm;max-width:none;min-height:0;padding:14mm 13mm;font-size:12px}#livia-fab{display:none!important}}\n\n/* 16/12: conserto do iPhone (campos um em cima do outro) e organização por cores */\n#livia input[type=date],#livia input[type=time],#livia input[type=number]{-webkit-appearance:none;appearance:none;display:block;min-width:0;max-width:100%;line-height:50px;text-align:left}\n#livia input::-webkit-date-and-time-value{text-align:left;margin:0}\n#livia input::-webkit-datetime-edit{padding:0}\n#livia .adi,#livia #lv-dlg .g,#livia #lv-dlg .g2{grid-template-columns:minmax(0,1fr)!important;gap:2px}\n#livia .adi>div,#livia #lv-dlg .g>div,#livia #lv-dlg .g2>div{min-width:0}\n#livia .adi label{margin:12px 0 6px;color:#fff;font-weight:700}\n#livia .nv .lin{flex-wrap:wrap;row-gap:8px}\n#livia .ch .est{min-width:56px}\n#livia .sec h3{font-size:15px;letter-spacing:.06em;text-transform:none;color:#fff;justify-content:flex-start;gap:10px}\n#livia .sec h3 .n{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;font:800 15px system-ui;color:#1d1406;background:var(--cor,#dfbf88);flex:none}\n#livia .s1{--cor:#dfbf88}#livia .s2{--cor:#b69be8}#livia .s3{--cor:#5fd49a}#livia .sfolha{--cor:#7cb4f0}#livia .s5{--cor:#b8b2c4}\n#livia #lv-dlg .grp{margin-top:16px;padding:14px;border-radius:18px;border:1px solid var(--borda)}\n#livia #lv-dlg .grp .gt{margin:0 0 2px;font:800 13px system-ui;letter-spacing:.14em;text-transform:uppercase;color:var(--cor)}\n#livia #lv-dlg .grp label.c{margin-top:12px}\n#livia #lv-dlg .gh{--cor:#b69be8}#livia #lv-dlg .gv{--cor:#dfbf88}#livia #lv-dlg .ge{--cor:#5fd49a}\n#livia #lv-dlg .ge .nv:last-child{border-bottom:0}\n/* cores escolhidas (opção B, 16/12) */\n#livia .sec>.vidro{background:color-mix(in srgb,var(--cor) 14%,transparent);border-color:color-mix(in srgb,var(--cor) 45%,transparent)}\n#livia .s2 .dia{background:color-mix(in srgb,var(--cor) 10%,transparent);border-color:color-mix(in srgb,var(--cor) 35%,transparent)}\n#livia #lv-dlg .grp{background:color-mix(in srgb,var(--cor) 13%,transparent);border-color:color-mix(in srgb,var(--cor) 45%,transparent)}\n#livia .sec h3{color:var(--cor)}\n\n/* 16/12 revisão: ajustes do revisor-visual */\n#livia .ltx-top::before{background:#100e17}\n#livia .dia .m .s .nw{white-space:normal}\n#livia .dia{grid-template-columns:48px minmax(0,1fr) auto}\n@media (max-width:360px){#livia .dia{grid-template-columns:44px minmax(0,1fr);row-gap:4px}#livia .dia .v{grid-column:2;text-align:left}#livia .dia .v small{display:inline;margin-left:6px}}\n#livia .dlg-acoes .btn{padding:0 10px;white-space:nowrap;font-size:16px}\n#livia #lv-folha .barra .acoes{flex-wrap:wrap}\n#livia #lv-folha .barra .btn{white-space:nowrap;padding:0 12px}\n@media (max-width:360px){#livia #lv-folha .barra .acoes{width:100%}#livia #lv-folha .barra .acoes .btn{flex:1}}\n#livia #lv-dlg .grp>p.calc:last-child{margin-bottom:0}\n#livia .s2 .dia.feriado{border-color:rgba(223,191,136,.6)}\n@supports not (color:color-mix(in srgb,red,blue)){#livia .s1>.vidro{background:rgba(223,191,136,.12)}#livia .s2>.vidro,#livia .s2 .dia{background:rgba(182,155,232,.10)}#livia .s3>.vidro{background:rgba(95,212,154,.12)}#livia .s5>.vidro{background:rgba(184,178,196,.10)}#livia #lv-dlg .gh{background:rgba(182,155,232,.12)}#livia #lv-dlg .gv{background:rgba(223,191,136,.12)}#livia #lv-dlg .ge{background:rgba(95,212,154,.12)}}\n";(document.head||document.documentElement).appendChild(st)}
 (function(){
'use strict';
const HTML="<svg width=\"0\" height=\"0\" style=\"position:absolute\">\n <symbol id=\"lv-i-back\" viewBox=\"0 0 24 24\"><path d=\"M15 18l-6-6 6-6\"/></symbol>\n <symbol id=\"lv-i-next\" viewBox=\"0 0 24 24\"><path d=\"M9 18l6-6-6-6\"/></symbol>\n <symbol id=\"lv-i-home\" viewBox=\"0 0 24 24\"><path d=\"M3 11l9-7 9 7\"/><path d=\"M5 10v10h14V10\"/></symbol>\n <symbol id=\"lv-i-meta\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"12\" cy=\"12\" r=\".6\"/></symbol>\n <symbol id=\"lv-i-eq\" viewBox=\"0 0 24 24\"><circle cx=\"9\" cy=\"8\" r=\"3.2\"/><path d=\"M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6\"/><path d=\"M16 5.2a3 3 0 010 5.6M18 14.5c1.8.8 3 2.7 3 5\"/></symbol>\n <symbol id=\"lv-i-nota\" viewBox=\"0 0 24 24\"><path d=\"M6 3h9l4 4v14H6z\"/><path d=\"M14 3v5h5M9 13h7M9 17h5\"/></symbol>\n <symbol id=\"lv-i-pes\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8\"/></symbol>\n <symbol id=\"lv-i-sino\" viewBox=\"0 0 24 24\"><path d=\"M6 16V11a6 6 0 0112 0v5l2 2H4z\"/><path d=\"M10 20a2 2 0 004 0\"/></symbol>\n <symbol id=\"lv-i-info\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 8v.01M12 11v6\"/></symbol>\n <symbol id=\"lv-i-doc\" viewBox=\"0 0 24 24\"><path d=\"M6 3h9l4 4v14H6z\"/><path d=\"M14 3v5h5\"/><path d=\"M9 13h7M9 17h7\"/></symbol>\n <symbol id=\"lv-i-print\" viewBox=\"0 0 24 24\"><path d=\"M7 9V3h10v6\"/><rect x=\"3\" y=\"9\" width=\"18\" height=\"8\" rx=\"2\"/><path d=\"M7 14h10v7H7z\"/></symbol>\n <symbol id=\"lv-i-share\" viewBox=\"0 0 24 24\"><path d=\"M12 3v12M7 8l5-5 5 5\"/><path d=\"M5 13v7h14v-7\"/></symbol>\n</svg>\n<div class=\"ltx-in\">\n <div class=\"ltx-top\">\n  <button class=\"ltx-x\" type=\"button\" id=\"lv-fechar\"><svg class=\"i\"><use href=\"#lv-i-back\"/></svg>Início</button>\n  <span class=\"ltx-marca\">LIFE TRAIL</span>\n </div>\n <h1 class=\"tit\">Vendedora Lívia</h1>\n <p class=\"sub\">Freelancer · até 31/12 · Loja 42 Linhares</p>\n <div class=\"sec vidro lembrete\">\n  <svg class=\"i\"><use href=\"#lv-i-sino\"/></svg>\n  <div><b>Toda segunda</b><span>Imprimir a folha da semana passada, a Lívia assina e você manda para o RH.</span></div>\n </div>\n <div id=\"lv-exbox\" class=\"sec vidro cartao\" hidden>\n  <div style=\"display:flex;align-items:center;justify-content:space-between;gap:10px\">\n   <div><span class=\"tag\">Exemplo</span><div class=\"sub\" style=\"font-size:13.5px;margin-top:6px\">Valores e lançamentos de teste, só para a prévia.</div></div>\n   <button class=\"btn peq cinza\" type=\"button\" id=\"lv-limparEx\">Limpar exemplo</button>\n  </div>\n </div>\n <section class=\"sec s1\">\n  <h3><span class=\"n\">1</span>O que foi combinado</h3>\n  <div class=\"vidro cartao info\">\n   <p>Freelancer até 31/12/2026. Comissão de <b id=\"lv-pct\">2%</b> sobre as vendas dela. Passagem de ida e volta por dia trabalhado (sugerido R$ 5,30 + R$ 5,30). Almoço aos sábados e feriados (sugerido R$ 30,00). Hora de almoço comprada, se precisar (sugerido R$ 30,00).</p>\n   <p class=\"sub\" style=\"font-size:13px;margin-top:8px\">O valor do dia você digita no lançamento. Os outros já vêm preenchidos e podem ser mudados.</p>\n   <button class=\"btn peq cinza\" type=\"button\" id=\"lv-editPct\" style=\"margin-top:12px\">Alterar comissão</button>\n  </div>\n </section>\n <section class=\"sec s2\">\n  <h3><span class=\"n\">2</span>Lançar os dias</h3>\n  <div class=\"vidro semana\">\n   <button class=\"seta\" type=\"button\" id=\"lv-prev\" aria-label=\"Semana anterior\"><svg class=\"i\"><use href=\"#lv-i-back\"/></svg></button>\n   <div class=\"meio\"><b id=\"lv-semTit\"></b><span id=\"lv-semSub\"></span></div>\n   <button class=\"seta\" type=\"button\" id=\"lv-next\" aria-label=\"Próxima semana\"><svg class=\"i\"><use href=\"#lv-i-next\"/></svg></button>\n  </div>\n  <div class=\"dias\" id=\"lv-dias\" style=\"margin-top:10px\"></div>\n  <p class=\"pe\">Toque em um dia para lançar. Feriado de Linhares: o RH confere.</p>\n </section>\n <section class=\"sec s3\">\n  <h3><span class=\"n\">3</span>Quanto ela tem para receber</h3>\n  <div class=\"vidro cartao\">\n   <table class=\"res\" id=\"lv-res\"></table>\n   <div class=\"adi\">\n    <div><label for=\"lv-adV\">Quanto já foi adiantado (R$)</label><input id=\"lv-adV\" inputmode=\"decimal\" placeholder=\"0,00\"></div>\n    <div><label for=\"lv-adD\">Dia em que foi adiantado</label><input id=\"lv-adD\" type=\"date\" min=\"2026-12-14\" max=\"2027-01-04\"></div>\n   </div>\n   <p class=\"erro-msg\" id=\"lv-adErro\" hidden>Não entendi o valor. Use só números, ex.: 200,00</p>\n  </div>\n </section>\n <section class=\"sec sfolha\"><h3><span class=\"n\">4</span>Folha para o RH</h3><button class=\"btn azul cheio\" type=\"button\" id=\"lv-gerar\"><svg class=\"i\"><use href=\"#lv-i-doc\"/></svg>Gerar folha para o RH</button></section>\n <section class=\"sec s5\">\n  <h3><span class=\"n\">5</span>Guardar os dados</h3>\n  <div class=\"vidro cartao\">\n   <p class=\"sub\" style=\"font-size:13.5px\">Toda segunda, toque em Fazer cópia e guarde o arquivo. Se o iPhone apagar os dados, é só restaurar.</p>\n   <div class=\"copia\">\n    <button class=\"btn peq verde\" type=\"button\" id=\"lv-bkFazer\">Fazer cópia (arquivo)</button>\n    <button class=\"btn peq cinza\" type=\"button\" id=\"lv-bkRest\">Restaurar cópia</button>\n   </div>\n   <input type=\"file\" id=\"lv-bkArq\" accept=\".json,application/json\" hidden>\n  </div>\n </section>\n</div>\n<dialog id=\"lv-dlg\" aria-label=\"Lançamento\"></dialog>\n<div id=\"lv-folha\" role=\"dialog\" aria-label=\"Folha para o RH\">\n <div class=\"barra\">\n  <button class=\"btn peq cinza\" type=\"button\" id=\"lv-fechaFolha\"><svg class=\"i\"><use href=\"#lv-i-back\"/></svg>Voltar</button>\n  <div class=\"acoes\">\n   <button class=\"btn peq azul\" type=\"button\" id=\"lv-compartilhar\"><svg class=\"i\"><use href=\"#lv-i-share\"/></svg>Compartilhar</button>\n   <button class=\"btn azul peq\" type=\"button\" id=\"lv-imprimir\"><svg class=\"i\"><use href=\"#lv-i-print\"/></svg>Imprimir / PDF</button>\n  </div>\n </div>\n <p class=\"dica\" id=\"lv-dicaA4\">Arraste para o lado para ver a folha inteira. Na impressão ela sai em A4.</p>\n <div class=\"a4wrap\"><div class=\"a4\" id=\"lv-a4\"></div></div>\n</div>";

if(document.getElementById('livia'))return;
const ROOT=document.createElement('div');
ROOT.id='livia';ROOT.setAttribute('aria-label','Vendedora Lívia');
ROOT.innerHTML=HTML;
document.body.appendChild(ROOT);
let folhaSt=null;
function folhaPrint(on){
 document.documentElement.classList.toggle('livia-folha',on);
 if(on&&!folhaSt){folhaSt=document.createElement('style');folhaSt.id='livia-pagina';folhaSt.textContent='@page{size:A4 portrait;margin:0}';document.head.appendChild(folhaSt)}
 if(!on&&folhaSt){folhaSt.remove();folhaSt=null}
}

const PREVIA=false; // so na previa: carrega dados de exemplo
const KEY='lt_katiuscia_livia_v2';
const INICIO=new Date(2026,11,15), FIM=new Date(2026,11,31);
const FERIADOS={'2026-12-25':'Natal'};
const EMPRESA={razao:'AM COMERCIO VAREJISTA DE ROUPAS E ACESSORIOS LTDA',cnpj:'33.431.720/0001-60',loja:'Loja Indus Corp - Linhares (Loja 42)'};
const NOMES=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
const NOMES_L=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];

// datas
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const segunda=d=>add(d,-((d.getDay()+6)%7));
const dm=d=>String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0');
const dmy=d=>dm(d)+'/'+d.getFullYear();
const noContrato=d=>d>=INICIO&&d<=FIM;
const PRIMEIRA=segunda(INICIO), ULTIMA=segunda(FIM);
const SUG={pi:5.30,pv:5.30,alm:30,ha:30};
const sugereAlmoco=d=>d.getDay()===6||!!FERIADOS[iso(d)];

// dinheiro
const brl=v=>(+v||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
// le valor digitado: "1.250", "1.250,50", "R$ 30", "5,3". Vazio = null. Ilegivel = NaN.
const numIn=s=>{if(s===''||s==null)return null;let t=String(s).replace(/R\$|\s/g,'');if(t==='')return null;
 if(t.includes(','))t=t.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(t))t=t.replace(/\./g,'');
 return /^-?\d+(\.\d+)?$/.test(t)?parseFloat(t):NaN};
// valor de um campo, nunca negativo; marca o campo se nao der para ler
const lerCampo=el=>{const v=numIn(el.value);const ruim=Number.isNaN(v);el.classList.toggle('erro',ruim);return ruim?NaN:Math.max(0,v||0)};
const vIn=v=>v?(+v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}):'';
const n2=v=>(+v||0).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const horasTxt=m=>{const h=Math.floor(m/60),r=m%60;return r?h+'h'+String(r).padStart(2,'0'):h+'h'};
const r2=v=>Math.round(v*100)/100;

// dados: tudo digitado por dia
function vazio(){return{pct:2,dias:{},adi:{}}}
function exemplo(){
 const d=vazio();
 const L=(ent,sai,int,diaria,vendas,alm,ha,obs)=>({ent,sai,int,diaria,vendas,pi:5.30,pv:5.30,alm,ha,obs:obs||'',pct:2,ex:true});
 d.dias={
  '2026-12-15':L('09:00','18:00',60,80,850,0,0),
  '2026-12-16':L('09:00','18:00',60,80,1200,0,0),
  '2026-12-17':{folga:true,ex:true},
  '2026-12-18':L('13:00','22:00',60,80,640,0,0),
  '2026-12-19':L('09:00','17:00',60,70,1500,30,30,'Trabalhou na hora do almoço'),
  '2026-12-20':L('14:00','20:00',0,60,410,0,0)
 };
 d.adi={'2026-12-14':{valor:200,data:'2026-12-21',ex:true}};
 return d;
}
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// limpa dados vindos do aparelho ou de um arquivo: so passa o que tem formato certo
const ehObj=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
const DATA_RE=/^\d{4}-\d{2}-\d{2}$/, HORA_RE=/^([01]\d|2[0-3]):[0-5]\d$/;
const nOk=x=>{const n=+x;return isFinite(n)?Math.max(0,n):0};
function limpar(n){
 if(!ehObj(n)||!ehObj(n.dias))return null;
 const pct=+n.pct, out={pct:isFinite(pct)&&pct>=0&&pct<=100?pct:2,dias:{},adi:{}};
 for(const [k,r] of Object.entries(n.dias)){
  if(!DATA_RE.test(k)||!ehObj(r))continue;
  if(r.folga){out.dias[k]={folga:true};if(r.ex===true)out.dias[k].ex=true;continue}
  const d={ent:typeof r.ent==='string'&&HORA_RE.test(r.ent)?r.ent:'',sai:typeof r.sai==='string'&&HORA_RE.test(r.sai)?r.sai:'',
   int:Math.min(1440,nOk(r.int)),diaria:nOk(r.diaria),vendas:nOk(r.vendas),pi:nOk(r.pi),pv:nOk(r.pv),alm:nOk(r.alm),ha:nOk(r.ha),
   obs:typeof r.obs==='string'?r.obs.slice(0,120):''};
  if(r.pass!=null)d.pass=nOk(r.pass);
  const p=+r.pct;if(r.pct!=null&&isFinite(p)&&p>=0&&p<=100)d.pct=p;
  if(r.ex===true)d.ex=true;
  out.dias[k]=d;
 }
 if(ehObj(n.adi))for(const [k,a] of Object.entries(n.adi)){
  if(!DATA_RE.test(k)||!ehObj(a))continue;
  out.adi[k]={valor:nOk(a.valor),data:typeof a.data==='string'&&DATA_RE.test(a.data)?a.data:''};if(a.ex===true)out.adi[k].ex=true;
 }
 return out;
}
let D=null;
try{const s=localStorage.getItem(KEY);D=s?limpar(JSON.parse(s)):null}catch(e){D=null}
if(!D)D=PREVIA?exemplo():vazio();
function tiraExemplo(){for(const k in D.dias)if(D.dias[k]&&D.dias[k].ex)delete D.dias[k];for(const k in D.adi)if(D.adi[k]&&D.adi[k].ex)delete D.adi[k]}
const temExSemana=seg=>{for(let i=0;i<7;i++){const r=D.dias[iso(add(seg,i))];if(r&&r.ex)return true}const a=D.adi[iso(seg)];return !!(a&&a.ex)};
const temExemplo=()=>Object.values(D.dias).some(r=>r&&r.ex)||Object.values(D.adi).some(a=>a&&a.ex);
if(!PREVIA&&temExemplo()){tiraExemplo();try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}}
function salvar(){try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}}

let semana=segunda(new Date());
if(semana<PRIMEIRA)semana=PRIMEIRA; if(semana>ULTIMA)semana=ULTIMA;

function minutos(r){
 if(!r||r.folga||!r.ent||!r.sai)return 0;
 const [a,b]=r.ent.split(':').map(Number),[c,e]=r.sai.split(':').map(Number);
 let m=(c*60+e)-(a*60+b); if(m<0)m+=1440;
 m-=(+r.int||0); return Math.max(0,m);
}
const passDia=r=>r2((+r.pi||0)+(+r.pv||0)+(+r.pass||0));
const lancado=r=>!!(r&&!r.folga&&(r.ent||r.sai||+r.diaria||+r.vendas||+r.pi||+r.pv||+r.pass||+r.alm||+r.ha||r.obs));
const pctDia=r=>(r&&r.pct!=null)?+r.pct:(+D.pct||0);

// conta da semana (a mesma na tela e na folha)
function calcSemana(seg){
 const o={pcts:new Set(),min:0,diaria:0,vendas:0,com:0,pass:0,alm:0,ha:0,dias:[]};
 for(let i=0;i<7;i++){
  const d=add(seg,i),k=iso(d),r=D.dias[k]||null,ok=noContrato(d),t=ok&&lancado(r);
  const x={d,k,r,ok,t,m:0,com:0,tot:0};
  if(t){
   x.m=minutos(r);x.com=r2((+r.vendas||0)*pctDia(r)/100);if(+r.vendas)o.pcts.add(pctDia(r));
   x.tot=r2((+r.diaria||0)+x.com+passDia(r)+(+r.alm||0)+(+r.ha||0));
   o.min+=x.m;o.diaria+=+r.diaria||0;o.vendas+=+r.vendas||0;o.com+=x.com;o.pass+=passDia(r);o.alm+=+r.alm||0;o.ha+=+r.ha||0;
  }
  o.dias.push(x);
 }
 ['diaria','vendas','com','pass','alm','ha'].forEach(k=>o[k]=r2(o[k]));
 o.total=r2(o.diaria+o.com+o.pass+o.alm+o.ha);
 const a=D.adi[iso(seg)]||{};o.adi=+a.valor||0;o.adiData=a.data||'';
 o.receber=r2(o.total-o.adi);
 o.pctTxt=(o.pcts.size>1?'':(o.pcts.size?[...o.pcts][0]:(+D.pct||0)).toLocaleString('pt-BR')+'%');
 return o;
}

const $=id=>document.getElementById('lv-'+id);
function telaTopo(){$('pct').textContent=(+D.pct||0).toLocaleString('pt-BR')+'%'}
function telaSemana(){
 const fim=add(semana,6);
 $('semTit').textContent=dm(semana)+' a '+dm(fim);
 $('semSub').textContent=semana.getTime()===segunda(new Date()).getTime()?'Semana atual · segunda a domingo':'Segunda a domingo';
 $('prev').disabled=semana<=PRIMEIRA;$('next').disabled=semana>=ULTIMA;
 const S=calcSemana(semana),pct=S.pctTxt;
 $('exbox').hidden=!(PREVIA&&temExSemana(semana));
 $('dias').innerHTML=S.dias.map((x,i)=>{
  const fer=FERIADOS[x.k];let h,s='',chips='',v='';
  if(!x.ok){h=x.d<INICIO?'Antes do início':'Fora do contrato';s='Contrato de 15/12 a 31/12'}
  else if(x.r&&x.r.folga){h='Folga'}
  else if(!x.t){h='Sem lançamento';s='Toque para lançar'}
  else{
   const r=x.r;
   h=(r.ent&&r.sai?esc(r.ent)+' às '+esc(r.sai)+' · '+horasTxt(x.m):'Sem horário');
   s=(r.ent&&r.sai?'<span class="nw">Intervalo '+(+r.int||0)+' min</span> · ':'')+'<span class="nw">Vendas '+brl(r.vendas)+'</span>';
   chips=(+r.diaria?'<span class="chip on">Diária '+brl(r.diaria)+'</span>':'')+(passDia(r)?'<span class="chip on">Passagem '+brl(passDia(r))+'</span>':'')+
    (r.alm?'<span class="chip on">Almoço '+brl(r.alm)+'</span>':(sugereAlmoco(x.d)?'<span class="chip">Almoço?</span>':''))+
    (r.ha?'<span class="chip on">Hora almoço '+brl(r.ha)+'</span>':'');
   v=brl(x.tot)+'<small>no dia</small>';
  }
  if(fer)s=(s?s+' · ':'')+'<span class="fer">Feriado: '+fer+'</span>';
  else if(x.ok&&!x.t&&!(x.r&&x.r.folga)&&x.d.getDay()===6)s+=' · sábado tem almoço';
  return '<button type="button" class="dia'+(x.r&&x.r.folga?' folga':'')+(fer?' feriado':'')+'" data-i="'+i+'"'+(x.ok?'':' disabled')+'>'+
   '<span class="d"><b>'+NOMES[x.d.getDay()]+'</b><span>'+dm(x.d)+'</span></span>'+
   '<span class="m"><div class="h">'+h+'</div>'+(s?'<div class="s">'+s+'</div>':'')+(chips?'<div class="chips">'+chips+'</div>':'')+'</span>'+
   '<span class="v">'+v+'</span></button>';
 }).join('');
 $('res').innerHTML=
  '<tr><td>Diárias / horas<small>'+horasTxt(S.min)+' trabalhadas</small></td><td>'+brl(S.diaria)+'</td></tr>'+
  '<tr><td>Comissão '+pct+'<small>soma das comissões diárias · vendas '+brl(S.vendas)+'</small></td><td>'+brl(S.com)+'</td></tr>'+
  '<tr><td>Passagens</td><td>'+brl(S.pass)+'</td></tr>'+
  '<tr><td>Almoços</td><td>'+brl(S.alm)+'</td></tr>'+
  '<tr><td>Horas de almoço compradas</td><td>'+brl(S.ha)+'</td></tr>'+
  '<tr class="tot"><td>Total da semana</td><td>'+brl(S.total)+'</td></tr>'+
  '<tr><td>Adiantamento salarial</td><td>− '+brl(S.adi)+'</td></tr>'+
  '<tr class="rec"><td>A receber</td><td id="lv-aReceber">'+brl(S.receber)+'</td></tr>';
 const a=D.adi[iso(semana)]||{};$('adV').value=vIn(a.valor);$('adV').classList.remove('erro');$('adErro').hidden=true;$('adD').value=a.data||'';
}
function tela(){telaTopo();telaSemana()}

// janela do dia
const dlg=$('dlg');
const IC_OK='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const IC_VOLTA='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
const chave=(id,nome,on)=>'<label class="ch"><input type="checkbox" id="lv-'+id+'" aria-label="'+nome+'"'+(on?' checked':'')+'><b></b><span class="est"><span class="on">SIM</span><span class="off">NÃO</span></span></label>';
function abrirDia(i){
 const d=add(semana,i),k=iso(d),fer=FERIADOS[k],sug=sugereAlmoco(d);
 const novo=!D.dias[k];
 const r=Object.assign({ent:'',sai:'',int:60,diaria:'',vendas:'',pi:novo?SUG.pi:0,pv:novo?SUG.pv:0,alm:novo&&sug?SUG.alm:0,ha:0,obs:''},D.dias[k]||{});
 if(r.pass&&!r.pi&&!r.pv){r.pi=r.pass}
 const opc=(c,l,sm,v)=>'<div class="nv"><div class="q">'+l+'<small>'+(sm||'Sugerido '+brl(SUG[c]))+'</small></div><div class="lin">'+chave('t_'+c,l,v)+'<div class="val"><span>R$</span><input class="vl" id="lv-v_'+c+'" inputmode="decimal" aria-label="'+l+' (R$)" value="'+vIn(v||SUG[c])+'"'+(v?'':' disabled')+'></div></div></div>';
 const folga=!!r.folga,money=(id,l,v,ph)=>'<div><label class="c" for="lv-'+id+'">'+l+'</label><input id="lv-'+id+'" inputmode="decimal" placeholder="'+(ph||'0,00')+'" value="'+vIn(v)+'"></div>';
 dlg.innerHTML='<h3>'+NOMES_L[d.getDay()].replace(/^./,c=>c.toUpperCase())+', '+dm(d)+'</h3>'+
  '<p class="sub">'+(fer?'Feriado: '+fer+' · ':'')+'Lançamento do dia da Lívia</p>'+
  '<div class="nv"><div class="q">Ela folgou neste dia?<small>Marque SIM se ela não trabalhou</small></div><div class="lin">'+chave('fFolga','Folga neste dia',folga)+'</div></div>'+
  '<div id="lv-fCampos"'+(folga?' hidden':'')+'>'+
  '<div class="grp gh"><p class="gt">Horário</p><div class="g"><div><label class="c" for="lv-fEnt">Que horas chegou</label><input type="time" id="lv-fEnt" value="'+esc(r.ent)+'"></div>'+
  '<div><label class="c" for="lv-fSai">Que horas saiu</label><input type="time" id="lv-fSai" value="'+esc(r.sai)+'"></div>'+
  '<div><label class="c" for="lv-fInt">Tempo de almoço (minutos)</label><input type="number" inputmode="numeric" min="0" step="5" id="lv-fInt" placeholder="min" aria-label="Intervalo em minutos" value="'+(+r.int||0)+'"></div></div>'+
  '<p class="calc" id="lv-fHoras"></p></div>'+
  '<div class="grp gv"><p class="gt">Dinheiro do dia</p><div class="g2">'+money('fDia','Quanto ela ganha pelo dia (R$)',r.diaria)+money('fVen','Quanto ela vendeu (R$)',r.vendas)+'</div>'+
  '<p class="calc" id="lv-fCom"></p></div>'+
  '<div class="grp ge"><p class="gt">O que ela ganhou a mais</p><p class="c dica-ch">Verde = SIM. O valor já vem preenchido e pode ser mudado.</p>'+
  opc('pi','Passagem ida','',r.pi)+opc('pv','Passagem volta','',r.pv)+
  opc('alm','Almoço',sug?(fer?'Feriado: dia de almoço':'Sábado: dia de almoço'):'Sábados e feriados',r.alm)+
  opc('ha','Trabalhou no horário do almoço','Hora de almoço paga',r.ha)+'</div>'+
  '<label class="c" for="lv-fObs">Anotação (se quiser)</label><input id="lv-fObs" maxlength="120" placeholder="Opcional" value="'+esc(r.obs)+'">'+
  '<p class="calc" id="lv-fTot"></p>'+
  '</div>'+
  '<p class="erro-msg" id="lv-fErro" hidden></p>'+
  '<div class="dlg-acoes"><button class="btn cinza" type="button" id="lv-fCanc">'+IC_VOLTA+'Voltar</button><button class="btn verde" type="button" id="lv-fOk">'+IC_OK+'Salvar dia</button></div>';
 const pDia=(D.dias[k]&&D.dias[k].pct!=null)?+D.dias[k].pct:(+D.pct||0);
 const val=c=>$('t_'+c).checked?lerCampo($('v_'+c)):0;
 const z=v=>Number.isNaN(v)?0:v;
 const upd=()=>{
  const m=minutos({ent:$('fEnt').value,sai:$('fSai').value,int:+$('fInt').value||0});
  const com=r2(z(lerCampo($('fVen')))*pDia/100);
  const tot=r2(z(lerCampo($('fDia')))+com+['pi','pv','alm','ha'].reduce((t,c)=>t+z(val(c)),0));
  const ruins=[...dlg.querySelectorAll('input.erro')];$('fErro').hidden=!ruins.length;$('fErro').textContent='Não entendi um valor (campo marcado). Use só números, ex.: 1.250,00';
  $('fHoras').innerHTML='Ela trabalhou: <b>'+horasTxt(m)+'</b>';
  $('fCom').innerHTML='Comissão de '+pDia.toLocaleString('pt-BR')+'% (a conta é sozinha): <b>'+brl(com)+'</b>';
  $('fTot').innerHTML='Total para receber neste dia: <b>'+brl(tot)+'</b>';
 };
 dlg.querySelectorAll('input').forEach(el=>el.addEventListener('input',upd));
 ['pi','pv','alm','ha'].forEach(c=>$('t_'+c).addEventListener('change',e=>{const v=$('v_'+c);v.disabled=!e.target.checked;if(e.target.checked&&!numIn(v.value))v.value=vIn(SUG[c]);if(!e.target.checked)v.classList.remove('erro');upd()}));
 upd();
 $('fFolga').onchange=e=>{$('fCampos').hidden=e.target.checked};
 sujo=false;
 $('fCanc').onclick=()=>fecharDlg();
 $('fOk').onclick=()=>{
  if($('fFolga').checked){D.dias[k]={folga:true};salvar();fecharDlg(true);telaSemana();return}
  const v={diaria:lerCampo($('fDia')),vendas:lerCampo($('fVen')),pi:val('pi'),pv:val('pv'),alm:val('alm'),ha:val('ha')};
  if(Object.values(v).some(Number.isNaN)){upd();const el=dlg.querySelector('input.erro');if(el)el.focus();return}
  const ent=$('fEnt').value,sai=$('fSai').value,int=Math.max(0,+$('fInt').value||0),av=[];
  if(ent&&sai){
   const [a,b]=ent.split(':').map(Number),[c,e]=sai.split(':').map(Number);let t=(c*60+e)-(a*60+b);
   if(t<0){av.push('A saída ('+sai+') é antes da entrada ('+ent+'). Passou da meia-noite?');t+=1440}
   if(t>14*60)av.push('O turno passa de 14 horas ('+horasTxt(t)+').');
   if(t>0&&int>=t)av.push('O intervalo ('+int+' min) é igual ou maior que o turno.');
  }else if(ent||sai)av.push('Falta '+(ent?'a saída':'a entrada')+'. As horas do dia ficam zeradas.');
  if(av.length&&!confirm(av.join('\n')+'\n\nSalvar mesmo assim?'))return;
  D.dias[k]=Object.assign({ent,sai,int,obs:$('fObs').value.trim(),pct:pDia},v);
  salvar();fecharDlg(true);telaSemana();
 };
 dlg.showModal();
}
$('dias').addEventListener('click',e=>{const b=e.target.closest('.dia');if(b&&!b.disabled)abrirDia(+b.dataset.i)});

$('editPct').onclick=()=>{
 dlg.innerHTML='<h3>Comissão</h3><p class="sub">Porcentagem sobre as vendas da Lívia. O combinado é 2%.</p>'+
  '<p class="sub">Vale para os dias lançados daqui em diante. Dias já salvos mantêm a comissão que tinham.</p><label class="c" for="lv-cPct">Comissão (%)</label><input id="lv-cPct" inputmode="decimal" value="'+vIn(D.pct)+'">'+
  '<div class="dlg-acoes"><button class="btn cinza" type="button" id="lv-cCanc">'+IC_VOLTA+'Voltar</button><button class="btn verde" type="button" id="lv-cOk">'+IC_OK+'Salvar</button></div>';
 sujo=false;
 $('cCanc').onclick=()=>fecharDlg();
 $('cOk').onclick=()=>{const v=lerCampo($('cPct'));if(Number.isNaN(v)){$('cPct').focus();return}D.pct=$('cPct').value.trim()===''?2:Math.min(100,v);salvar();fecharDlg(true);tela()};
 dlg.showModal();
};
let sujo=false;
dlg.addEventListener('input',()=>{sujo=true});dlg.addEventListener('change',()=>{sujo=true});
function fecharDlg(forca){if(!forca&&sujo&&!confirm('Fechar sem salvar o que foi digitado?'))return;sujo=false;dlg.close()}
dlg.addEventListener('cancel',e=>{e.preventDefault();fecharDlg()});
dlg.addEventListener('click',e=>{if(e.target!==dlg)return;const r=dlg.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)fecharDlg()});

$('prev').onclick=()=>{if(semana>PRIMEIRA){semana=add(semana,-7);telaSemana()}};
$('next').onclick=()=>{if(semana<ULTIMA){semana=add(semana,7);telaSemana()}};
function salvaAdi(){const v=lerCampo($('adV'));$('adErro').hidden=!Number.isNaN(v);if(Number.isNaN(v)){$('adV').focus();return}
 D.adi[iso(semana)]={valor:v,data:$('adD').value};salvar();telaSemana()}
$('adV').addEventListener('change',salvaAdi);$('adD').addEventListener('change',salvaAdi);
$('limparEx').onclick=()=>{if(!confirm('Apagar os dados de exemplo? Os lançamentos de verdade ficam.'))return;tiraExemplo();salvar();tela()};

// copia de seguranca em arquivo .json
$('bkFazer').onclick=()=>{
 const blob=new Blob([JSON.stringify({app:'lt_katiuscia_livia',versao:2,salvoEm:new Date().toISOString(),dados:D},null,1)],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='lifetrail-livia-copia-'+iso(new Date())+'.json';
 document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);
};
$('bkRest').onclick=()=>$('bkArq').click();
$('bkArq').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const rd=new FileReader();
 rd.onload=()=>{
  let novo=null;
  try{
   const j=JSON.parse(rd.result);
   if(!ehObj(j)||j.app!=='lt_katiuscia_livia')throw 0;
   novo=limpar(j.dados);if(!novo)throw 0;
   if(!PREVIA){for(const k in novo.dias)if(novo.dias[k].ex)delete novo.dias[k];for(const k in novo.adi)if(novo.adi[k].ex)delete novo.adi[k]}
   // ensaio: roda a conta de todas as semanas com os dados novos antes de trocar
   const velho=D;D=novo;try{for(let w=PRIMEIRA;w<=ULTIMA;w=add(w,7))calcSemana(w)}finally{D=velho}
  }catch(x){alert('Este arquivo não é uma cópia válida da página da Lívia. Nada foi mudado.');return}
  if(!confirm('Trocar os lançamentos deste aparelho pelos da cópia?'))return;
  D=novo;salvar();tela();alert('Cópia restaurada.');
 };
 rd.readAsText(f)};

// folha para o RH
function folhaHTML(){
 const S=calcSemana(semana),fim=add(semana,6),envio=add(semana,7),pct=S.pctTxt;
 const fmtData=s=>{if(!s)return '____/____/______';const [y,m,d]=s.split('-');return d+'/'+m+'/'+y};
 const obs=[];
 const linhas=S.dias.map(x=>{
  const fer=FERIADOS[x.k],base='<td class="l">'+NOMES[x.d.getDay()]+' '+dm(x.d)+(fer?'<br>('+fer+')':'')+'</td>';
  if(!x.ok)return '<tr>'+base+'<td colspan="11">'+(x.d<INICIO?'antes do início':'fora do contrato')+'</td></tr>';
  if(!x.t)return '<tr>'+base+'<td colspan="11">'+(x.r&&x.r.folga?'Folga':'—')+'</td></tr>';
  const r=x.r;if(r.obs)obs.push(dm(x.d)+': '+esc(r.obs));
  return '<tr>'+base+'<td>'+(esc(r.ent)||'—')+'</td><td>'+(esc(r.sai)||'—')+'</td><td>'+(+r.int||0)+'</td><td>'+horasTxt(x.m)+'</td><td class="r">'+n2(r.diaria)+'</td><td class="r">'+n2(r.vendas)+'</td><td class="r">'+n2(x.com)+'</td><td class="r">'+n2(passDia(r))+'</td><td class="r">'+n2(r.alm)+'</td><td class="r">'+n2(r.ha)+'</td><td class="r"><b>'+n2(x.tot)+'</b></td></tr>';
 }).join('');
 return '<div class="cab"><div><b>'+EMPRESA.razao+'</b><br>CNPJ '+EMPRESA.cnpj+'<br>'+EMPRESA.loja+'</div><div style="text-align:right">Freelancer<br>Contrato até 31/12/2026'+(PREVIA&&temExSemana(semana)?'<br><span class="ex">EXEMPLO</span>':'')+'</div></div>'+
 '<h1>Relatório semanal de freelancer — Lívia</h1><p class="s">Semana de '+(semana.getFullYear()!==fim.getFullYear()?dmy(semana):dm(semana))+' a '+dmy(fim)+'</p>'+
 '<p class="obs" style="margin:0">Valores em R$.</p><table><thead><tr><th>Dia</th><th>Entr.</th><th>Saída</th><th>Interv. (min)</th><th>Horas</th><th>Diária</th><th>Vendas</th><th>Comissão '+pct+'</th><th>Passagem</th><th>Almoço</th><th>Hora almoço</th><th>Total dia</th></tr></thead><tbody>'+linhas+
 '<tr><td class="l"><b>Total</b></td><td></td><td></td><td></td><td><b>'+horasTxt(S.min)+'</b></td><td class="r">'+n2(S.diaria)+'</td><td class="r">'+n2(S.vendas)+'</td><td class="r">'+n2(S.com)+'</td><td class="r">'+n2(S.pass)+'</td><td class="r">'+n2(S.alm)+'</td><td class="r">'+n2(S.ha)+'</td><td class="r"><b>'+n2(S.total)+'</b></td></tr></tbody></table>'+
 (obs.length?'<p class="obs"><b>Observações:</b> '+obs.join(' · ')+'</p>':'')+
 '<h2>Resumo</h2><table class="rs">'+
 '<tr><td>Diárias / horas ('+horasTxt(S.min)+')</td><td>'+brl(S.diaria)+'</td></tr>'+
 '<tr><td>Comissão '+pct+' (soma das comissões diárias) · vendas de '+brl(S.vendas)+'</td><td>'+brl(S.com)+'</td></tr>'+
 '<tr><td>Passagens</td><td>'+brl(S.pass)+'</td></tr>'+
 '<tr><td>Almoços</td><td>'+brl(S.alm)+'</td></tr>'+
 '<tr><td>Horas de almoço compradas</td><td>'+brl(S.ha)+'</td></tr>'+
 '<tr class="t"><td>Total da semana</td><td>'+brl(S.total)+'</td></tr>'+
 '<tr><td>(−) Adiantamento salarial</td><td>'+brl(S.adi)+'</td></tr>'+
 '<tr class="t"><td>A receber</td><td>'+brl(S.receber)+'</td></tr></table>'+
 '<h2>Adiantamento salarial</h2><p>Valor: <b>'+brl(S.adi)+'</b> &nbsp;·&nbsp; Data: <b>'+fmtData(S.adiData)+'</b></p>'+
 '<p class="obs">Feriados locais de Linhares são conferidos pelo RH. Comprovante do adiantamento enviado junto com esta folha.</p>'+
 '<p class="loc">Linhares, '+NOMES_L[envio.getDay()]+' '+dmy(envio)+'.</p>'+
 '<div class="ass"><div>Lívia (freelancer)</div><div>Katiúscia (gerente)</div></div>';
}
$('gerar').onclick=()=>{$('a4').innerHTML=folhaHTML();$('folha').classList.add('on');folhaPrint(true);$('folha').scrollTop=0;ROOT.querySelector('.a4wrap').scrollLeft=0};
$('fechaFolha').onclick=()=>{$('folha').classList.remove('on');folhaPrint(false)};
$('imprimir').onclick=()=>window.print();
$('compartilhar').onclick=async()=>{
 const fim=add(semana,6),nome='folha-livia-'+iso(semana)+'-a-'+iso(fim)+'.html';
 const css=(document.getElementById('livia-css')||{}).textContent||'';
 const doc='<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Folha Lívia</title><style>body{margin:0;background:#fff}'+(css.replace(/#livia /g,'').match(/\.a4[^{]*\{[^}]*\}/g)||[]).join('')+'@media print{@page{size:A4 portrait}}</style></head><body><div class="a4">'+folhaHTML()+'</div></body></html>';
 try{
  const f=new File([doc],nome,{type:'text/html'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Folha da Lívia'});return}
 }catch(e){if(e&&e.name==='AbortError')return}
 window.print();
};

tela();

/* abrir e fechar a tela da Lívia */
let ovAntes='';
function abrir(){
 if(ROOT.classList.contains('on'))return;
 ovAntes=document.documentElement.style.overflow;
 semana=segunda(new Date());if(semana<PRIMEIRA)semana=PRIMEIRA;if(semana>ULTIMA)semana=ULTIMA;
 tela();ROOT.classList.add('on');document.documentElement.style.overflow='hidden';ROOT.scrollTop=0;
}
function fechar(){
 if(dlg.open){sujo=false;dlg.close()}
 $('folha').classList.remove('on');folhaPrint(false);
 ROOT.classList.remove('on');document.documentElement.style.overflow=ovAntes;
}
$('fechar').addEventListener('click',fechar);
window.abrirLivia=abrir;

/* botão "Lívia" no menu de baixo do app */
const PES='<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>';
const ICONE='<svg class="i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+PES+'</svg>';
const fora=el=>!el.closest('#livia,#ltx,#ltx-dlg,#ltx-menu,#livia-fab');
const itens=el=>[...el.querySelectorAll('button,a[href]')].filter(b=>!b.hasAttribute('data-livia-nav')&&fora(b));
function rotulo(b,txt){
 const t=[...b.querySelectorAll('*')].reverse().find(x=>!x.closest('svg')&&x.tagName.toLowerCase()!=='svg'&&!x.children.length&&x.textContent.trim());
 if(t){t.textContent=txt;return}
 const nos=[...b.childNodes].filter(n=>n.nodeType===3&&n.nodeValue.trim());
 if(nos.length){nos[0].nodeValue=txt;nos.slice(1).forEach(n=>n.remove())}else b.append(txt);
}
function copiaItem(modelo,marca){
 const b=modelo.cloneNode(true);
 for(const el of [b,...b.querySelectorAll('*')])for(const a of [...el.attributes]){
  if(/^(data-|aria-current|aria-pressed|aria-selected|on|id$)/.test(a.name))el.removeAttribute(a.name)}
 b.classList.remove('on','active','ativo','atual','sel','selected','is-active','current');
 b.setAttribute(marca,'');b.setAttribute('aria-label','Lívia');b.removeAttribute('title');
 if(b.tagName==='A'){b.setAttribute('href','#');b.setAttribute('role','button')}else b.type='button';
 const sv=b.querySelector('svg');
 if(sv){const n=sv.cloneNode(false);if(!n.getAttribute('viewBox'))n.setAttribute('viewBox','0 0 24 24');n.innerHTML=PES;sv.replaceWith(n)}
 else{const im=b.querySelector('img');if(im)im.remove();b.insertAdjacentHTML('afterbegin',ICONE)}
 rotulo(b,'Lívia');
 return b;
}
function ajustar(nav){
 const lv=nav.querySelector('[data-livia-nav]');if(!lv)return;
 const g=lv.parentElement;g.style.removeProperty('grid-template-columns');
 const d=getComputedStyle(g).display;if(d!=='grid'&&d!=='inline-grid')return;
 const irmaos=[...g.children].filter(x=>x!==lv&&getComputedStyle(x).display!=='none');if(irmaos.length<2)return;
 const t0=irmaos[0].getBoundingClientRect().top;
 const umaLinha=irmaos.every(x=>Math.abs(x.getBoundingClientRect().top-t0)<4);
 if(umaLinha&&Math.abs(lv.getBoundingClientRect().top-t0)>=4)g.style.setProperty('grid-template-columns','repeat('+(irmaos.length+1)+',minmax(0,1fr))','important');
}
function colocar(nav){
 if(!nav.querySelector('[data-livia-nav]')){
  const its=itens(nav);if(its.length<3)return;
  const modelo=its.find(b=>!/\b(on|active|ativo|atual)\b/.test(b.className)&&!b.hasAttribute('aria-current'))||its[0];
  const b=copiaItem(modelo,'data-livia-nav');
  b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();abrir()});
  its[its.length-1].after(b);
 }
 ajustar(nav);
}
function noFundo(el){
 if(!fora(el))return false;const r=el.getBoundingClientRect();if(!r.width||!r.height)return false;
 return r.bottom>=innerHeight-60&&r.top>innerHeight*.5&&itens(el).length>=3;
}
function acharNav(){
 const n=document.querySelector('#nav')||document.querySelector('nav.nav');
 if(n&&fora(n)&&itens(n).length>=3)return n;
 for(const el of document.querySelectorAll('nav'))if(noFundo(el))return el;
 for(const el of document.querySelectorAll('body>*,body>*>*,body>*>*>*'))if(getComputedStyle(el).position==='fixed'&&noFundo(el))return el;
 return null;
}
function ligar(nav){
 colocar(nav);
 new MutationObserver(()=>{if(!nav.querySelector('[data-livia-nav]'))colocar(nav)}).observe(nav,{childList:true,subtree:true});
 if(window.ResizeObserver)new ResizeObserver(()=>ajustar(nav)).observe(nav);
 addEventListener('resize',()=>ajustar(nav));
}
function reserva(){
 const m=document.getElementById('ltx-menu');
 if(m&&!m.querySelector('[data-livia-menu]')){
  const mod=m.querySelector('button');
  const b=mod?copiaItem(mod,'data-livia-menu'):Object.assign(document.createElement('button'),{type:'button',innerHTML:ICONE+'<span>Lívia</span>'});
  b.setAttribute('data-livia-menu','');
  b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();m.hidden=true;abrir()});
  m.appendChild(b);
 }
 if(!document.getElementById('livia-fab')){
  const f=document.createElement('button');f.id='livia-fab';f.type='button';f.setAttribute('aria-label','Abrir a página da vendedora Lívia');
  f.innerHTML=ICONE+'<span>Lívia</span>';f.addEventListener('click',abrir);document.body.appendChild(f);
 }
}
const t0=Date.now();
(function procura(){
 let nav=null;try{nav=acharNav()}catch(e){}
 if(nav){ligar(nav);return}
 if(Date.now()-t0<10000){setTimeout(procura,300);return}
 reserva();
})();
})();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',montar,{once:true});else montar();
})();
