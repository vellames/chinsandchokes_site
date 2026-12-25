import type { Messages } from '..';

/** `/image-credits`: where the drawing of each fighter comes from. */
export const imageCredits: Messages['imageCredits'] = {
  meta: {
    description:
      'Chins & Chokesの選手イラストのもとになった写真と、わかっている撮影者とライセンスの一覧です。',
  },
  title: '画像クレジット',
  intro:
    '当サイトの選手のポートレートは写真ではなくイラストです。写真をもとにAIで作り、服と背景を変え、帽子とメガネは外しています。撮影者や選手が当サイトを推薦しているわけではありません。このページには、クレジットがわかっている写真をすべて載せています。',
  shareAlike:
    '写真が継承（Share Alike）のライセンス（CC BY-SA）の場合、当サイトのイラストも同じライセンスで公開しています。',
  /** `<source></source>` is where the author, the license and the link of the photo go. */
  photo: '写真：<source></source>',
};
