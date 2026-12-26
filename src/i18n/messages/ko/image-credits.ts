import type { Messages } from '..';

/** `/image-credits`: where the drawing of each fighter comes from. */
export const imageCredits: Messages['imageCredits'] = {
  meta: {
    description:
      'Chins & Chokes의 선수 그림에 쓰인 사진들, 그리고 사진마다 우리가 아는 작가와 라이선스.',
  },
  title: '이미지 출처',
  intro:
    '이 사이트의 선수 초상은 사진이 아니라 그림이에요. 사진을 바탕으로 AI로 만들고, 옷과 배경을 바꾸고, 모자와 안경은 뺐어요. 사진작가와 선수들이 우리 사이트를 지지하거나 후원하는 건 아니에요. 이 페이지에는 출처를 아는 모든 사진이 실려 있어요.',
  shareAlike:
    '사진이 동일조건변경허락 라이선스(CC BY-SA)라면, 우리 그림도 같은 라이선스로 공유돼요.',
  /** `<source></source>` is where the author, the license and the link of the photo go. */
  photo: '사진: <source></source>',
};
