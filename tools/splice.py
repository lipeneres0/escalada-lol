#!/usr/bin/env python3
"""Insere src/<nome>.js no index.html entre /*@@SPLICE:<nome>@@*/ e /*@@END:<nome>@@*/.
Uso: python3 tools/splice.py mapa rota10   (sem nomes = todos os src/*.js)"""
import sys, os, re, glob
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
idx = os.path.join(root, 'index.html')
names = sys.argv[1:] or [os.path.basename(f)[:-3] for f in glob.glob(os.path.join(root, 'src', '*.js'))]
s = open(idx, encoding='utf-8').read()
for n in names:
    code = open(os.path.join(root, 'src', n + '.js'), encoding='utf-8').read().strip()
    a, b = '/*@@SPLICE:%s@@*/' % n, '/*@@END:%s@@*/' % n
    i, j = s.index(a), s.index(b)
    s = s[:i + len(a)] + '\n' + code + '\n' + s[j:]
    print('ok', n, len(code))
open(idx, 'w', encoding='utf-8').write(s)
