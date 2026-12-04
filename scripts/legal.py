import json
from pathlib import Path
root = Path(__file__).resolve().parents[2]
source = json.loads((root / 'File/legal-source.json').read_text())
titles = {'terms': 'Terms of Use', 'privacy': 'Privacy Policy'}
kinds = {'Heading 1': 'heading', 'Heading 2': 'subheading', 'List Bullet': 'item', 'Normal': 'paragraph'}
legal = {}
for kind, items in source.items():
    # First two lines are the document label and title, shown as the page h1.
    assert items[1]['text'].strip().lower() == titles[kind].lower(), kind
    blocks = []
    for item in items[2:]:
        text = ' '.join(item['text'].split())
        if not text: continue
        t = kinds[item['style']]
        if t == 'item':
            if blocks and blocks[-1]['type'] == 'list': blocks[-1]['items'].append(text)
            else: blocks.append({'type': 'list', 'items': [text]})
        else:
            blocks.append({'type': t, 'text': text})
    flat = [x for b in blocks for x in (b.get('items') or [b['text']])]
    assert flat == [' '.join(i['text'].split()) for i in items[2:] if i['text'].strip()], kind
    legal[kind] = {'title': titles[kind], 'blocks': blocks}
out = root / 'site/src/app/content/legal.ts'
out.write_text('export type LegalBlock = { type: "heading" | "subheading" | "paragraph"; text: string } | { type: "list"; items: string[] };\n'
               'export const legal: Record<"privacy" | "terms", { title: string; blocks: LegalBlock[] }> = '
               + json.dumps(legal, ensure_ascii=False, indent=2) + ';\n')
print({k: len(v['blocks']) for k, v in legal.items()})
