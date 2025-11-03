import { promisify } from 'util';

import * as CryptoJS from 'crypto-js';
// Link: https://medium.com/@adarsh-d/aes-encryption-and-decryption-in-javascript-using-cryptojs-81b57205711d
export const encryptAES = (plainText: string, secret = 'D44JhqMGXfP28MUZ') => {
  const key = CryptoJS.enc.Utf8.parse(secret);
  const iv = CryptoJS.lib.WordArray.create(key.words.slice(0, 4));
  // Encrypt the plaintext
  const cipherText = CryptoJS.AES.encrypt(plainText, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  return cipherText.toString();
};

export const decryptAES = (
  cipherText,
  secret = 'D44JhqMGXfP28MUZ',
  iv = 'RDQ0SmhxTUdYZlAyOE1VWg==',
) => {
  // IV is a base64 string
  const iv1 = CryptoJS.enc.Base64.parse(iv);

  const key = CryptoJS.enc.Utf8.parse(secret);
  const cipherBytes = CryptoJS.enc.Base64.parse(cipherText);

  const decrypted = CryptoJS.AES.decrypt({ ciphertext: cipherBytes }, key, {
    iv: iv1,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });

  return decrypted.toString(CryptoJS.enc.Utf8);
};
export async function decrypt(
  encryptedInput,
  secret = 'D44JhqMGXfP28MUZ',
  salt = 'ayX9xdZ4vIEb8fPA',
) {
  const ivSize = 16;
  const keyConfig = {
    name: 'AES-CBC',
    length: 256,
  };
  const pbkdf2Config = {
    name: 'PBKDF2',
    iterations: 65536,
    hash: 'SHA-256',
  };

  const encoder = new TextEncoder();

  const encryptedData = Uint8Array.from(atob(encryptedInput), (c) =>
    c.charCodeAt(0),
  );

  const [iv, cipherText] = [
    encryptedData.slice(0, ivSize),
    encryptedData.slice(ivSize),
  ];

  const baseKey = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    pbkdf2Config.name,
    false,
    ['deriveKey'],
  );

  const key = await crypto.subtle.deriveKey(
    {
      ...pbkdf2Config,
      salt: encoder.encode(salt),
    },
    baseKey,
    keyConfig,
    true,
    ['decrypt'],
  );

  const decrypted = await crypto.subtle.decrypt(
    { name: keyConfig.name, iv },
    key,
    cipherText,
  );

  return new TextDecoder().decode(decrypted);
}
