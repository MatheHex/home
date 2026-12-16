"""从完整档案索引生成页面所需的分组计数。"""
import argparse
import json

from verify import ROOT


def source_counts():
    original = (ROOT / 'archive-index.js').read_text(encoding='utf-8')
    groups = json.loads(original.partition('const ARCHIVE_INDEX = ')[2])
    return [[count, int(year), int(region)] for count, _, year, region, *_ in groups]


def render_counts():
    groups = json.dumps(source_counts(), ensure_ascii=False, separators=(',', ':'))
    return '// 由 review/build_archive_counts.py 生成。每组依次为档案数、公元年份、地区编号。\nconst ARCHIVE_COUNTS = ' + groups + '\n'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='校验现有文件')
    args = parser.parse_args()
    path = ROOT / 'archive-counts.js'
    expected = render_counts()
    if args.check:
        if not path.exists() or path.read_text(encoding='utf-8') != expected:
            parser.error('档案分组计数需要重新生成')
    else:
        path.write_text(expected, encoding='utf-8')


if __name__ == '__main__':
    main()
