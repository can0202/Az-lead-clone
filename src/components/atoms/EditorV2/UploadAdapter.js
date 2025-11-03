import { message } from 'antd';

import { store } from 'redux/store';
import { encryptAES } from 'utils/Package';
export default class UploadAdapter {
  constructor(loader, uploadUrl, onUploadingImage) {
    this.loader = loader;
    this.uploadUrl = uploadUrl;
    this.accessToken = store.getState().auth.accessToken;
    this.crmtokenId = store.getState().auth.crmtokenId;
    this.xcrmtoken = store.getState().auth.xcrmtoken;
    this.onUploadingImage = onUploadingImage;
  }

  upload() {
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    this.onUploadingImage && this.onUploadingImage(true);
    const formData = new FormData();
    return this.loader.file.then((file) =>
      new Promise((resolve, reject) => {
        formData.append('upload', file, file.name);
        const time = new Date().getTime();
        const plainText = {
          crmtokenId: this.crmtokenId,
          accessTimeOut: time,
        };
        const requestCrmToken = encryptAES(JSON.stringify(plainText));
        return fetch(this.uploadUrl, {
          method: 'POST',
          headers: {
            'X-CSRF-TOKEN': 'CSRF-Token',
            Authorization: `Bearer ${this.accessToken}`,
            'X-CRM-Token': this.xcrmtoken,
            'Request-CRM-Token': requestCrmToken,
          },
          body: formData,
        })
          .then((res) => {
            return res.json();
          })
          .then((d) => {
            if (d.url) {
              // eslint-disable-next-line @typescript-eslint/no-unused-expressions
              this.onUploadingImage && this.onUploadingImage(false);
              this.loader.uploaded = true;
              if (d.message) {
                message.error(d.message);
              }
              resolve({
                default: d.url,
              });
            } else {
              reject(`Couldn't upload file: ${file.name}.`);
            }
          });
      }).catch((error) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-expressions
        this.onUploadingImage && this.onUploadingImage(false);
        return reject(error);
      }),
    );
  }
}
