"""Run from the project root with Python 3.10+ and Node. Uses only trusted local course sources."""
import ast
import asyncio
import contextlib
import inspect
import io
import itertools
import json
import math
import re
import sqlite3
import subprocess

loader = """
const fs=require('node:fs'),vm=require('node:vm'),a={};
a.window=a;
vm.createContext(a);
for(const file of JSON.parse(fs.readFileSync('content/manifest.json','utf8'))){
    const dir=file==='js/markdown.js'?'runtime/':'content/';
    vm.runInContext(fs.readFileSync(dir+file,'utf8'),a,{filename:file});
}
const {ARTICLES,MODS}=a.TechHub.createCatalog(a);
const docs={...a.LessonArticles,...Object.fromEntries(ARTICLES.map(x=>[x.id,x.markdown]))};
const lessons=a.HubCatalog.flatMap(c=>c.lessons);
process.stdout.write(JSON.stringify({docs,patterns:MODS.patterns,lessons,
    guides:a.FoundationGuides,src:[...lessons,...a.ArticleLessons],helpers:a.pythonChecks}));
"""
source=json.loads(subprocess.check_output(['node','-e',loader]))
docs=source['docs']
blocks={key:re.findall(r'^\x60{3}python[ \t]*\r?\n(.*?)^\x60{3}',doc,re.M|re.S) for key,doc in docs.items()}
for key,snippets in blocks.items():
    for i,s in enumerate(snippets):
        compile(s,f'{key} block {i+1}','exec')
print('Compiled',sum(map(len,blocks.values())),'Python blocks in',len(docs),'guides and articles')

def execute(code):
    scope={}
    with contextlib.redirect_stdout(io.StringIO()):
        exec(code,scope)
    return scope

lessons={item['id']:item for item in source['lessons']}
assert len(lessons)==len(source['lessons']) and all(docs.get(key) for key in lessons)
answers={
    'cf': [7*3,2**5,0b110101,0xB4,5*1024*8,len('ab猫猫猫'.encode()),math.ceil(8193/4096),5*math.ceil(13/8),
           3,250-256,1/2+1/8,5+8-4,20e6/2e9*1000,200+8*5,3,4,
           6+4*3,0+4+5,9*16+37%16,10+1,10*3+5/100*1000,4+2,6*(5-4),2+2+2+1,
           1000*8/2e6*1000,2**(32-27),2*45+15,3+4+1+5*4,1/.25,(1-.2**2)*100,sorted([9,1,4,7])[2],5+4+2-3],
    'ma': [5-4*3,18/24*100,(17+3)/4,math.log2(96/3),(19-7)/(6-2),18+12-7,math.comb(8,2),(32-8)/(5-2),
           math.hypot(-5,12),3*4-2*5,3*2+2*5,2*4+3*0+1*5,3*4-2*5,(10+4)/2,(-2)**3,6*2/4,
           2/8,10/40,16/(16+24),2*.75+10*.25,((2-5)**2+(8-5)**2)/2,math.comb(3,2)/8,20/math.sqrt(25),55-40,
           3+3,2*(-4),2*(2*3+1)*2,8*3/2,6*2,1-.25*2*(1-3),4+0+16,3*4+2],
}
assert len(source['guides'])==64
for prefix,values in answers.items():
    for i,value in enumerate(values,1):
        key=f'{prefix}-{i:02}'
        lesson=lessons[key]
        guide=source['guides'][key]
        assert math.isclose(value,lesson['practice']['result']),key
        assert len(lesson['lineNotes'])==len(lesson['example'].splitlines()),key
        assert all(len(row)==len(guide['table'][0]) for row in guide['table']),key
        assert docs[key].count(':::qa ')==3 and guide['experiment'] in blocks[key][0],key
        with contextlib.redirect_stdout(io.StringIO()) as stdout:
            exec(guide['experiment'],{})
        assert stdout.getvalue().rstrip()==guide['expected'],(key,stdout.getvalue(),guide['expected'])
print('All 64 foundation experiments, calculation keys, tables and line notes passed')

templates={p['name']:p['code'] for p in source['patterns']}
first=execute(templates['Binary Search on Answer'])['first_true']
assert first(1,3,lambda x:False) is None
assert first(3,2,lambda x:True) is None
for cut in range(1,6):
    assert first(1,5,lambda n:n>=cut)==cut
tree=execute(templates['Fenwick Tree / BIT (CP-Algo)'])['BIT'](3)
for i in (0,-1,4):
    try:
        tree.add(i,2)
    except IndexError:
        continue
    raise AssertionError(i)
tree.add(1,4)
tree.add(3,7)
assert [tree.sum(i) for i in range(4)]==[0,4,4,11]

def algorithm(name):
    s=next(s for s in blocks['cp-04-string-algorithms'] if 'def '+name+'(' in s)
    return execute(s)[name]

kmp,z,manacher=map(algorithm,['kmp_search','z_search','longest_palindrome_manacher'])
strings=[''.join(x) for n in range(5) for x in itertools.product('a#^$',repeat=n)]
for text in strings:
    result=manacher(text)
    candidates=(text[i:j] for i in range(len(text)+1) for j in range(i,len(text)+1))
    assert result in text and result==result[::-1]
    assert len(result)==max(len(s) for s in candidates if s==s[::-1])
    for pattern in strings[1:21]:
        expected=[i for i in range(len(text)) if text.startswith(pattern,i)]
        assert kmp(text,pattern)==z(text,pattern)==expected

sql=next(s for s in re.findall(r'^\x60{3}sql\s*\n(.*?)^\x60{3}',docs['dbms-02-advanced-sql'],re.S|re.M) if 'Mistake 1.' in s)
db=sqlite3.connect(':memory:')
db.executescript("""
CREATE TABLE users(id INTEGER PRIMARY KEY,name TEXT);
CREATE TABLE orders(id INTEGER PRIMARY KEY,user_id INTEGER,status TEXT);
INSERT INTO users VALUES(1,'Alex'),(2,'Alex'),(3,'Jo');
INSERT INTO orders VALUES(1,1,'paid'),(2,2,'pending');
""")
queries=[q for q in sql.split(';') if q.strip()]
assert len(queries)==3
assert sorted(db.execute(queries[0]))==[('Alex',2),('Jo',0)]
assert list(db.execute(queries[1]))==[(1,'Alex',1)]
assert sorted(db.execute(queries[2]))==[(1,'Alex',1),(2,'Alex',0),(3,'Jo',0)]

loss=lambda gaps:sum(math.log1p(math.exp(-d)) for d in gaps)/2
raw=loss([3,2])
double=loss([math.tanh(d/2) for d in (3,2)])
assert f'# Wrong (double softmax): {double:.4f} | Right: {raw:.4f}' in blocks['dln-04'][1]
for logits in [[2.2,0.3,-0.5],[0.1,1.9,-0.2],[1.1,0.9,0.2],[1.8,-0.4,-0.8]]:
    exp=list(map(math.exp,logits))
    expected=', '.join(f'{x/sum(exp):.2f}' for x in exp)
    assert '['+expected+']' in docs['pt-07']
print('Template boundaries, string algorithms, join examples and numerical outputs passed')


async def evaluate(code, env, mode='exec'):
    compiled = compile(code, 'lesson.py', mode, flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
    result = eval(compiled, env)
    return await result if inspect.isawaitable(result) else result


async def audit_lessons():
    counts = dict(examples=0, solutions=0, checks=0, challenges=0, native_syntax=0)
    for item in source['src']:
        key = item['id']
        if item.get('native'):
            compile(item['native'], key, 'exec')
            counts['native_syntax'] += 1
        for kind in ('example', 'answer', 'depth'):
            if not item.get(kind):
                continue
            code = item[kind]['program'] if kind == 'depth' else item[kind]
            env = {'__name__': '__main__'}
            with contextlib.redirect_stdout(io.StringIO()) as output:
                await evaluate(code, env)
                if kind == 'example':
                    counts['examples'] += 1
                elif kind == 'depth':
                    result = float(output.getvalue().splitlines()[-1])
                    assert math.isclose(result, item[kind]['result'], abs_tol=1e-7), key
                    counts['challenges'] += 1
                else:
                    env['_output'] = output.getvalue()
                    exec(source['helpers'], env)
                    for test in item['tests'].splitlines():
                        statements = ast.parse(test).body
                        for statement in statements[:-1]:
                            await evaluate(ast.unparse(statement), env)
                        assert await evaluate(ast.unparse(statements[-1]), env, 'eval'), (key, test)
                        counts['checks'] += 1
                    counts['solutions'] += 1
    for pattern in source['patterns']:
        compile(pattern['code'], pattern['name'], 'exec')
    print('Course and library checks passed', counts)


asyncio.run(audit_lessons())


def snippet(prefix, marker):
    return next(s for key, parts in blocks.items() if key.startswith(prefix)
                for s in parts if marker in s)


# Extract only deterministic logic. The CI example must never contact an LLM in this test.
gate = snippet('ragas-04-', 'def checked_means')
check = execute(gate[gate.index('THRESHOLDS ='):gate.index('def main(')])['checked_means']
valid = dict(faithfulness=0.95, context_recall=0.87)
assert check([valid], 1) == valid
for rows, count in [([], 0), ([valid], 2), ([{}], 1)] + [
        ([valid, dict(valid, faithfulness=x)], 2)
        for x in (None, -0.1, 1.01, math.inf, math.nan)]:
    try:
        check(rows, count)
    except (KeyError, TypeError, ValueError):
        continue
    raise AssertionError(rows)

estimate = execute(snippet('dln-90', 'def estimate_training_vram_'))
memory = next(fn for name, fn in estimate.items() if name.startswith('estimate_training_vram_'))
for mixed, expected_mib in ((False, 824.0), (True, 640.9)):
    assert list(memory(25_000_000, 32, 2_500_000, 'adamw', mixed).values())[-1] == expected_mib
for size in (1, 2, 4, 8):
    assert f'{32*224*224*3*size/2**20:.2f} MiB' in docs['tf-01']
for count in (4, 10):
    assert f'{(1-.999**count)*525600:,.1f} min' in docs['swe-10']
for size in (2, 1/8):
    assert f'{1024*128*size*10**6/10**9:.3f} GB' in next(
        body for key,body in docs.items() if key.startswith('rag-exp-04-'))
assert f'{(18-8)*100/18:.1f}%' in next(body for key,body in docs.items() if key.startswith('iv-01-'))
assert '1 − 2η' in docs['dln-06']

executed = 0
for key, parts in blocks.items():
    if key.startswith(('dsa-', 'cp-', 'swe-')):
        scope = {}
        for index, code in enumerate(parts):
            try:
                with contextlib.redirect_stdout(io.StringIO()):
                    exec(code, scope)
            except Exception as err:
                raise AssertionError((key,index,str(err))) from err
            executed += 1
print('Executed', executed, 'additional algorithm and software engineering blocks')

histogram = execute(snippet('dsa-02-', 'def largest_rectangle_area'))['largest_rectangle_area']
subarrays = execute(snippet('dsa-01-', 'def subarray_sum_equals_k'))['subarray_sum_equals_k']
for n in range(6):
    for seq in itertools.product(range(3), repeat=n):
        intervals = [seq[i:j] for i in range(n) for j in range(i+1,n+1)]
        assert histogram(list(seq)) == max((min(s)*len(s) for s in intervals),default=0)
        signed = [v-1 for v in seq]
        assert subarrays(signed, 0) == sum(sum(s)==len(s) for s in intervals)
print('Ragas gate, memory, availability, percentages and exhaustive small array checks passed')

swe_answers = [
    2*5*3, 4*3+2, 3*4*.75, 100/((16+20+24)/3), 1000*.001, 12*3-4, 17/20*100,
    (3+4*6+15)/6, (1+3+2+2)/4, 15+25+10+2*5, 6*2+4*2, 24/(12-4),
    80*.05+10*2, 34/40*100, 20/50*100, .05*4000,
]
for number, expected in enumerate(swe_answers, 1):
    key = f'swe-{number:02}'
    assert math.isclose(lessons[key]['practice']['result'], expected), key
assert db.execute('SELECT 1 NOT IN (1,NULL), 2 NOT IN (1,NULL)').fetchone() == (0,None)
assert 'FALSE' in next(x for x in source['src'] if x['id'].startswith('dbsql-01-'))['options'][0]
bridges = execute(snippet('cp-03-', 'def tarjan_bridges'))['tarjan_bridges']
assert bridges(2, [(0,1), (0,1)]) == []
edit = execute(snippet('dsa-05-', 'def min_edit_distance_1d'))
for a,b in [('', 'long'), ('kitten', 'sitting'), ('x', 'x'), ('abcde', 'ab')]:
    assert edit['min_edit_distance_1d'](a,b) == edit['min_edit_distance_memo'](b,a)
print('Software engineering keys, SQL NULL behavior, parallel edges and edit distance passed')
agreement = execute(snippet('ragas-04-', 'def cohens_kappa'))
kappa = agreement['cohens_kappa']
assert round(kappa(agreement['human_labels'], agreement['judge_labels']), 3) == 0.675
for x,y in [([], []), ([1],[0,1]), ([0,0],[0,0]), ([1,1],[1,1]), ([2],[0])]:
    try:
        kappa(x,y)
    except ValueError:
        continue
    raise AssertionError((x,y))
print('Kappa calculation and invalid-input checks passed')

# Educational coverage and related reading
with open('content/reading-steps.json', encoding='utf-8') as file:
    steps = json.load(file)
assert set(steps) == set(docs), set(steps) ^ set(docs)
assert len({s['question'].casefold() for s in steps.values()}) == len(steps)
for key, step in steps.items():
    assert step['question'].endswith('?') and step['answer'].strip(), key
    seen = set()
    target = key
    while target != '-':
        assert target in steps and target not in seen, (key, target)
        seen.add(target)
        target = steps[target]['key']
print('Verified worked examples and related reading paths for', len(steps), 'documents')

# Execute the long-form Python lessons in reading order, with separate lesson namespaces.
# This is in addition to the interactive practice examples tested above.
from tempfile import TemporaryDirectory
import os
prior = os.getcwd()
published = {}
with TemporaryDirectory() as sandbox:
    try:
        os.chdir(sandbox)
        for number in range(1,33):
            key = f'py-{number:02}'
            scope = {'__name__': '__main__'}
            output = io.StringIO()
            assert blocks[key] and len(blocks[key]) == len(re.findall(r'^[ \t]*`{3}python\s*$',docs[key],re.M)), key
            with contextlib.redirect_stdout(output):
                for index, listing in enumerate(blocks[key],1):
                    exec(compile(listing, f'{key} listing {index}', 'exec'),scope)
            published[key] = output.getvalue()
            if key == 'py-08':
                assert scope['report']([20,20]) == (40,0)
            if key == 'py-18':
                for bad in ('free',True,0.5):
                    try:
                        scope['Product']('Pen',bad)
                    except TypeError:
                        continue
                    raise AssertionError(bad)
            if key == 'py-26':
                for line in published[key].splitlines():
                    assert '# '+line in docs[key], line
                assert scope['ways'](30)==scope['ways_iterative'](30)
    finally:
        os.chdir(prior)
assert 'outer\ninner\n42' in published['py-23']
assert 'peak: 2' in published['py-30']
assert "['val:os', 'val:flaky', 'val:os', None]" in published['py-32']
print('Executed',sum(len(blocks[k]) for k in published),'long-form Python listings in 32 articles')

