"""阿芽 3D 模組同步：
- 有 aya.js：把它換進 engine.html 的 Aya 模組
- 沒有 aya.js：直接用 engine.html 裡的 Aya 模組
然後用 preview.src.html 產生 aya-stages-preview.html"""
import os
root = os.path.dirname(os.path.abspath(__file__))
p = lambda *a: os.path.join(root, *a)
eng = open(p('engine.html'), encoding='utf-8').read()
a = eng.index('const Aya = (() => {')
b = eng.index('\n\n/* ================= 朗讀')
if os.path.exists(p('aya.js')):
    aya = open(p('aya.js'), encoding='utf-8').read().rstrip('\n')
    eng = eng[:a] + aya + eng[b:]
    open(p('engine.html'), 'w', encoding='utf-8').write(eng)
else:
    aya = eng[a:b]
pv = open(p('preview.src.html'), encoding='utf-8').read().replace('/*__AYA__*/', aya)
open(p('aya-stages-preview.html'), 'w', encoding='utf-8').write(pv)
print('aya module', len(aya), 'bytes')
