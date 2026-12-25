import type { Messages } from '..';

/** `/image-credits`: where the drawing of each fighter comes from. */
export const imageCredits: Messages['imageCredits'] = {
  meta: {
    description: 'Chins & Chokes 选手画像背后的照片，以及我们掌握的作者和许可协议。',
  },
  title: '图片来源',
  intro:
    '本站的选手肖像是画像，不是照片。我们用 AI 根据照片绘制，换掉了服装和背景，并去掉了帽子和眼镜。摄影师和选手并没有为我们背书。本页列出所有我们掌握来源信息的照片。',
  shareAlike: '如果照片采用相同方式共享的许可（CC BY-SA），我们的画像也以同样的许可共享。',
  /** `<source></source>` is where the author, the license and the link of the photo go. */
  photo: '照片：<source></source>',
};
