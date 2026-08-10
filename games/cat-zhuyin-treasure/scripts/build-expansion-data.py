"""Build the fixed 101-500 Zhuyin data from the official MOE concise dictionary.

Usage:
  python build-expansion-data.py --check
  python build-expansion-data.py --dictionary path/to/dict_concised.xlsx --check

The generated JavaScript and prompt manifest are committed, so the dictionary is
only a provenance/validation input and is never needed by the game at runtime.
"""

from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path


EXPECTED_OPENPYXL_VERSION = '3.1.5'
EXPECTED_DICTIONARY_SHA256 = 'a9a4fd7259180113bfae2e94110eae87ac4dcf0bfcc91a6437c3ad4773ab7865'
EXPECTED_SOURCE_FINGERPRINT = '1f8da77e565f011d636ce8c8454bdd9571d48af7e38b9500a367efd52dfa81f5'


ORIGINAL_WORDS = {
    '貓', '狗', '魚', '花', '車', '書', '手', '米', '馬', '鳥', '牛', '羊', '雨', '火', '山', '水',
    '月', '星', '船', '球', '包', '杯', '瓶', '筆', '刀', '桃', '燈', '糖', '鼓', '褲', '糕', '口',
    '風', '房', '湖', '籃', '梨', '雞', '七', '鞋', '箱', '紙', '吃', '獅', '樹', '草', '傘', '棗',
    '蟲', '桌', '菜', '珠', '竹', '門', '冰', '金', '網', '碗', '蛇', '蛋', '床', '鹿', '熊',
    '蘋果', '西瓜', '蝴蝶', '火車', '書包', '雨傘', '太陽', '飛機', '電話', '眼鏡', '鉛筆', '老師',
    '學校', '公園', '冰箱', '蛋糕', '牙刷', '彩虹', '香蕉', '草莓',
}


SINGLE_WORDS = """
人 天 地 日 雲 雪 海 河 田 土 石 沙 木 林 葉 果 瓜 豆 飯 茶 湯 鹽 肉 蔥 薑 蒜 鴨 鵝 兔 鼠
豬 虎 猴 龜 蜂 蟬 蛙 蝦 蟹 頭 臉 眼 耳 鼻 牙 腳 心 肩 腿 毛 髮 窗 牆 屋 椅 鐘 鏡 尺 盒
袋 帽 衣 襪 裙 橋 路 井 塔 鈴 旗 盤 叉 匙 鍋 壺 光 影 色 圓 方 短 大 小 高 低 坐 站 跑
走 跳 笑 哭 聽 唱 畫 寫 讀 喝 洗 睡
""".split()


DOUBLE_CANDIDATES = """
爸爸 媽媽 哥哥 姐姐 弟弟 妹妹 爺爺 奶奶 朋友 同學 醫生 護士 警察 農夫 工人 廚師 司機 畫家
歌手 客人 頭髮 眉毛 眼睛 耳朵 鼻子 嘴巴 牙齒 舌頭 脖子 肩膀 手臂 手指 肚子 膝蓋 腳趾
外套 襯衫 裙子 襪子 帽子 白兔 黑熊 老虎 獅子 猴子 松鼠 狐狸 斑馬 河馬 犀牛 袋鼠 駱駝
企鵝 海豚 鯨魚 鯊魚 章魚 海星 水母 烏龜 青蛙 蝸牛 螞蟻 蜜蜂 蜻蜓 蚯蚓 蜘蛛 孔雀 鸚鵡
麻雀 白飯 麵包 饅頭 水餃 麵條 稀飯 湯圓 餅乾 糖果 布丁 牛奶 豆漿 果汁 汽水 開水 紅茶
綠茶 咖啡 雞蛋 豆腐 玉米 地瓜 番茄 蘿蔔 南瓜 冬瓜 香菇 木耳 葡萄 橘子 檸檬 芒果 柚子
櫻桃 鳳梨 木瓜 椰子 教室 黑板 課桌 椅子 窗戶 屋頂 地板 樓梯 電梯 廚房 客廳 臥室 浴室
馬桶 毛巾 肥皂 牙膏 梳子 鏡子 時鐘 鬧鐘 手錶 剪刀 膠水 蠟筆 書本 課本 字典 信封 郵票
相片 玩具 積木 風箏 氣球 陀螺 拼圖 娃娃 皮球 鞦韆 天空 白雲 彩霞 閃電 雷聲 大地 森林
樹葉 樹枝 樹根 花朵 花瓣 種子 稻田 池塘 小溪 瀑布 沙灘 海浪 島嶼 石頭 泥土 太空 地球
月亮 公車 卡車 貨車 單車 機車 輪船 帆船 漁船 火箭 捷運 車站 機場 港口 馬路 隧道 城堡
商店 市場 醫院 郵局 銀行 餐廳 農場 動物 起床 刷牙 洗臉 洗手 洗澡 穿衣 吃飯 喝水 走路
跑步 跳舞 唱歌 畫畫 寫字 讀書 拍手 游泳 騎車 踢球 丟球 開門 關門 掃地 拖地 澆水 種花
煮飯 睡覺 微笑 哭泣 春天 夏天 秋天 冬天 早晨 中午 晚上 今天 明天 昨天 星期 時間 聲音
顏色 圓形 方形 三角 左邊 右邊 前面 後面 裡面 外面 上面 下面 大小 高低 長短 快慢 冷熱
多少 第一 第二 生日 禮物 卡片 音樂 故事 兒歌 遊戲 運動 足球 籃球 棒球 羽球 排球 跳繩
牙醫 店員 校長 園丁 船員 漁夫 木匠 作家 記者 演員
""".split()


TRIPLE_CANDIDATES = """
長頸鹿 梅花鹿 小白兔 大熊貓 小熊貓 無尾熊 北極熊 金絲猴 黑猩猩 穿山甲 食蟻獸 土撥鼠
紅毛猩 大象龜 寄居蟹 熱帶魚 金魚缸 鬥魚缸 漢堡包 三明治 冰淇淋 巧克力 甜甜圈 爆米花
荷包蛋 滷肉飯 蛋炒飯 牛肉麵 陽春麵 小籠包 紅豆湯 綠豆湯 玉米湯 番茄醬 花生醬 棉花糖
棒棒糖 遊樂園 動物園 植物園 圖書館 博物館 美術館 電影院 消防局 警察局 理髮店 洗衣店
文具店 麵包店 咖啡店 停車場 運動場 游泳池 火車站 公車站 飛機場 電視機 洗衣機 吹風機
吸塵器 照相機 計算機 收音機 錄音機 熱水瓶 保溫杯 電風扇 冷氣機 垃圾桶 望遠鏡 放大鏡
指南針 溜滑梯 蹺蹺板 向日葵 蒲公英 牽牛花 玫瑰花 百合花 聖誕樹 仙人掌 含羞草 椰子樹
蘋果樹 香蕉樹 毛毛蟲 獨角仙 螢火蟲 鍬形蟲 啄木鳥 貓頭鷹 白頭翁 和平鴿 好朋友
小朋友 機器人 消防員 運動員 飛行員 太空人 魔術師 科學家 音樂家 藝術家 工程師 建築師
理髮師 服務員 吃早餐 吃午餐 吃晚餐 做早操 放風箏 打籃球 踢足球 拍皮球 捉迷藏 玩積木
看電視 聽音樂 說故事 讀課文 寫作業 過馬路 搭公車 坐火車 騎單車 穿外套 戴帽子 洗衣服
曬衣服 收玩具 丟垃圾 擦桌子 開窗戶 關電燈 澆花草 餵小狗 抱小貓 紅綠燈 斑馬線
安全帽 救護車 消防車 垃圾車 腳踏車 摩托車 遙控車 玩具車 賽跑者 游泳圈 救生圈 雨衣
手電筒 文具盒 鉛筆盒 原子筆 自動筆 削筆器 訂書機 資料夾 作業簿 聯絡簿 故事書 圖畫書
水彩筆 油畫筆 水彩盒 午餐盒 便當盒 野餐墊 睡袋 帳篷燈 登山鞋 雨鞋套 小木屋
摩天輪 海盜船 旋轉椅 彈珠台 夾娃娃 布娃娃 洋娃娃 木頭人 不倒翁 萬花筒
幼兒園 托兒所 水族館 天文館 體育館 展覽館 音樂廳 火車頭 垃圾袋 購物袋 塑膠袋 電冰箱
抽水機 飲水機 打字機 縫衣機 割草機 果汁機 微波爐 瓦斯爐 電磁爐 平底鍋 變色龍 大猩猩
眼鏡蛇 響尾蛇 北極狐 帝王蟹 珊瑚礁 水仙花 杜鵑花 茉莉花 雞冠花 康乃馨 鬱金香 九重葛
麵包樹 聖誕紅 金針花 四季豆 地瓜葉 高麗菜 花椰菜 大白菜 小白菜 青江菜 胡蘿蔔 馬鈴薯
小黃瓜 茶葉蛋 太陽蛋 蔥油餅 蘿蔔糕 牛肉湯 酸辣湯 冬瓜茶 柳橙汁 檸檬汁 綠豆糕
""".split()


INITIAL_SWAPS = {
    'ㄅ': 'ㄆ', 'ㄆ': 'ㄅ', 'ㄇ': 'ㄈ', 'ㄈ': 'ㄇ', 'ㄉ': 'ㄊ', 'ㄊ': 'ㄉ',
    'ㄋ': 'ㄌ', 'ㄌ': 'ㄋ', 'ㄍ': 'ㄎ', 'ㄎ': 'ㄍ', 'ㄏ': 'ㄍ', 'ㄐ': 'ㄑ',
    'ㄑ': 'ㄐ', 'ㄒ': 'ㄑ', 'ㄓ': 'ㄔ', 'ㄔ': 'ㄓ', 'ㄕ': 'ㄙ', 'ㄖ': 'ㄌ',
    'ㄗ': 'ㄘ', 'ㄘ': 'ㄗ', 'ㄙ': 'ㄕ', 'ㄧ': 'ㄩ', 'ㄨ': 'ㄩ', 'ㄩ': 'ㄧ',
    'ㄚ': 'ㄛ', 'ㄛ': 'ㄚ', 'ㄜ': 'ㄝ', 'ㄝ': 'ㄜ', 'ㄞ': 'ㄟ', 'ㄟ': 'ㄞ',
    'ㄠ': 'ㄡ', 'ㄡ': 'ㄠ', 'ㄢ': 'ㄤ', 'ㄤ': 'ㄢ', 'ㄣ': 'ㄥ', 'ㄥ': 'ㄣ',
    'ㄦ': 'ㄜ',
}


PRONUNCIATION_OVERRIDES = {
    # The dictionary keeps multiple senses/pronunciations in separate rows. These
    # concrete picture-card meanings intentionally select the child-facing sense.
    '地': 'ㄉㄧˋ',
    '石': 'ㄕˊ',
    '葉': 'ㄧㄝˋ',
    '蝦': 'ㄒㄧㄚ',
    '色': 'ㄙㄜˋ',
    '跑': 'ㄆㄠˇ',
    '讀': 'ㄉㄨˊ',
}


def load_dictionary(path: Path) -> dict[str, str]:
    digest = hashlib.sha256(path.read_bytes()).hexdigest()
    if digest != EXPECTED_DICTIONARY_SHA256:
        raise RuntimeError(
            f'dictionary checksum mismatch: expected {EXPECTED_DICTIONARY_SHA256}, got {digest}'
        )
    import openpyxl
    if openpyxl.__version__ != EXPECTED_OPENPYXL_VERSION:
        raise RuntimeError(
            f'openpyxl {EXPECTED_OPENPYXL_VERSION} is required, got {openpyxl.__version__}'
        )
    sheet = openpyxl.load_workbook(path, read_only=True, data_only=True).active
    values: dict[str, str] = {}
    for row in sheet.iter_rows(min_row=2, values_only=True):
        word, zhuyin = row[0], row[6]
        if isinstance(word, str) and isinstance(zhuyin, str):
            values.setdefault(word.strip(), ' '.join(zhuyin.split()))
    return values


def load_committed_source(manifest_path: Path) -> dict[str, str]:
    entries = json.loads(manifest_path.read_text(encoding='utf-8'))
    source = [
        {'levelId': entry['levelId'], 'word': entry['word'], 'zhuyin': entry['zhuyin']}
        for entry in entries
    ]
    payload = json.dumps(source, ensure_ascii=False, separators=(',', ':')).encode()
    digest = hashlib.sha256(payload).hexdigest()
    if digest != EXPECTED_SOURCE_FINGERPRINT:
        raise RuntimeError(
            f'committed source fingerprint mismatch: expected {EXPECTED_SOURCE_FINGERPRINT}, got {digest}'
        )
    return {entry['word']: entry['zhuyin'] for entry in source}


def write_or_check(path: Path, content: str, check: bool) -> None:
    if check:
        if not path.is_file() or path.read_text(encoding='utf-8') != content:
            raise RuntimeError(f'generated output is stale: {path}')
        return
    path.write_text(content, encoding='utf-8')


def choose(candidates: list[str], length: int, count: int, dictionary: dict[str, str]) -> list[str]:
    selected: list[str] = []
    for word in candidates:
        if len(word) != length or word in ORIGINAL_WORDS or word in selected or word not in dictionary:
            continue
        selected.append(word)
        if len(selected) == count:
            break
    if len(selected) != count:
        missing = [word for word in candidates if word not in dictionary]
        raise RuntimeError(f'only selected {len(selected)}/{count}; missing dictionary entries: {missing}')
    return selected


def distractor(zhuyin: str) -> str:
    characters = list(zhuyin)
    for index, character in enumerate(characters):
        replacement = INITIAL_SWAPS.get(character)
        if replacement:
            characters[index] = replacement
            return ''.join(characters)
    raise ValueError(f'cannot create distractor for {zhuyin}')


def javascript_module(global_name: str, levels: list[dict]) -> str:
    payload = json.dumps(levels, ensure_ascii=False, indent=2)
    variable_name = f'{global_name}_DATA'
    return f"""'use strict';\n\nconst {variable_name} = {payload};\n\nif (typeof module === 'object' && module.exports) {{\n  module.exports = {variable_name};\n}} else {{\n  globalThis.{global_name} = {variable_name};\n}}\n"""


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument('--dictionary', type=Path)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()

    game_root = Path(__file__).resolve().parents[1]
    data_root = game_root / 'js' / 'data'
    data_root.mkdir(parents=True, exist_ok=True)
    questions_root = game_root / 'assets' / 'questions'
    manifest_path = questions_root / 'generation-manifest.json'
    dictionary = (
        load_dictionary(args.dictionary)
        if args.dictionary
        else load_committed_source(manifest_path)
    )
    dictionary.update(PRONUNCIATION_OVERRIDES)
    selected = [
        (choose(SINGLE_WORDS, 1, 100, dictionary), 'single-character'),
        (choose(DOUBLE_CANDIDATES, 2, 200, dictionary), 'double-character'),
        (choose(TRIPLE_CANDIDATES, 3, 100, dictionary), 'triple-character'),
    ]

    previous = {}
    if manifest_path.exists():
        previous = {entry['levelId']: entry for entry in json.loads(manifest_path.read_text(encoding='utf-8'))}

    next_level = 101
    manifest = []
    for words, category in selected:
        block: list[dict] = []
        for word in words:
            level_id = next_level
            next_level += 1
            image_path = f'./assets/questions/level-{level_id}.webp'
            block.append({
                'id': level_id,
                'chapter': (level_id + 9) // 10,
                'category': category,
                'word': word,
                'zhuyin': dictionary[word],
                'distractorZhuyin': distractor(dictionary[word]),
                'visual': {
                    'type': 'image',
                    'value': image_path,
                    'alt': f'清楚呈現「{word}」的兒童插圖',
                },
                'speechText': word,
                'learningFocus': '聽辨詞語中的注音與聲調',
            })
            old = previous.get(level_id, {})
            generated_file = questions_root / f'level-{level_id}.webp'
            manifest.append({
                'levelId': level_id,
                'word': word,
                'zhuyin': dictionary[word],
                'file': f'level-{level_id}.webp',
                'status': (
                    old.get('status') if generated_file.is_file() and old.get('status') == 'verified'
                    else 'generated' if generated_file.is_file()
                    else 'pending'
                ),
                'source': 'ChatGPT/Codex built-in Image Gen',
                'prompt': (
                    f'適合台灣國小一年級注音遊戲、清楚呈現「{word}」的單一主體兒童插圖；'
                    '暖色簡潔背景、圓潤柔和、縮圖仍容易辨認；不得出現文字、注音、數字、標誌或浮水印。'
                ),
            })

        for offset in range(0, len(block), 100):
            chunk = block[offset:offset + 100]
            start, end = chunk[0]['id'], chunk[-1]['id']
            write_or_check(
                data_root / f'levels-{start:03d}-{end:03d}.js',
                javascript_module(f'CAT_ZHUYIN_LEVELS_{start}_{end}', chunk),
                args.check,
            )

    write_or_check(
        manifest_path,
        json.dumps(manifest, ensure_ascii=False, indent=2) + '\n',
        args.check,
    )
    verb = 'verified' if args.check else 'generated'
    print(f'{verb} {next_level - 101} levels and {len(manifest)} image prompts')


if __name__ == '__main__':
    main()
