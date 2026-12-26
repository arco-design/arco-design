import React from 'react';
import { render, fireEvent } from '../../../tests/util';
import ConfigProvider from '../../ConfigProvider';
import ColorPicker from '..';
import enUS from '../../locale/en-US';
import trTR from '../../locale/tr-TR';
import deDE from '../../locale/de-DE';

function getHistoryTitle(locale) {
  const component = render(
    <ConfigProvider locale={locale}>
      <ColorPicker showHistory />
    </ConfigProvider>
  );
  fireEvent.click(component.find('.arco-color-picker')[0]);
  return component.find('.arco-color-picker-colors-text')[0].textContent;
}

describe('ColorPicker locale', () => {
  it('uses the tr-TR strings', () => {
    expect(getHistoryTitle(trTR)).toBe(trTR.ColorPicker.history);
  });

  it('falls back to English when the locale has no ColorPicker strings', () => {
    expect(getHistoryTitle(deDE)).toBe(enUS.ColorPicker.history);
  });
});
