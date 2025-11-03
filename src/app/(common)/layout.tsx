'use client';
import React from 'react';

import CommonLayout from './CommonLayout';

export default function RootLayout({ children }: any) {
  return <CommonLayout>{children}</CommonLayout>;
}
