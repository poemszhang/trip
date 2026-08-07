const H5_ORIGIN = 'https://fanzhang.vercel.app';

Page({
  data: {
    url: '',
  },

  onLoad(options) {
    this.openH5(options);
  },

  openH5(options = {}) {
    const query = Object.entries(options)
      .filter(([key]) => !['scene', 'shareTicket'].includes(key))
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
      .join('&');

    const url = query
      ? `${H5_ORIGIN}/?from=mp&${query}`
      : `${H5_ORIGIN}/?from=mp`;

    this.setData({ url });
  },

  retry() {
    this.openH5();
  },

  onWebError(event) {
    console.error('[web-view] load error', event.detail);
    wx.showToast({ title: '页面加载失败', icon: 'none' });
  },

  onWebMessage(event) {
    // H5 可通过 wx.miniProgram.postMessage 向壳发送消息（需时再接）
    console.log('[web-view] message', event.detail.data);
  },

  onShareAppMessage() {
    return {
      title: '饭票 · 拍照记一笔饮食账',
      path: '/pages/index/index',
    };
  },
});
