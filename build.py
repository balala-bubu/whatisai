"""把 levels/level-*.js 塞進 engine.html 的 /*__LEVELS__*/，輸出 dist/index.html"""
import glob, os, sys
root = os.path.dirname(os.path.abspath(__file__))
eng = open(os.path.join(root, 'engine.html'), encoding='utf-8').read()
lv = ''.join(open(f, encoding='utf-8').read() + '\n' for f in sorted(glob.glob(os.path.join(root, 'levels', 'level-*.js'))))
assert '/*__LEVELS__*/' in eng
os.makedirs(os.path.join(root, 'dist'), exist_ok=True)
open(os.path.join(root, 'dist', 'index.html'), 'w', encoding='utf-8').write(eng.replace('/*__LEVELS__*/', lv))
print('built', len(lv), 'bytes of levels')
