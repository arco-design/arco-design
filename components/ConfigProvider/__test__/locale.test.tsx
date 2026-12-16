import React from 'react';
import { fireEvent, render } from '../../../tests/util';
import ConfigProvider from '..';
import enUS from '../../locale/en-US';
import hiIN from '../../locale/hi-IN';
import zhCN from '../../locale/zh-CN';
import mountTest from '../../../tests/mountTest';
import Calendar from '../../Calendar';
import DatePicker from '../../DatePicker';

mountTest(ConfigProvider);

describe('ConfigProvider locale', () => {
  it('enUs placeholder correctly', () => {
    const component = render(
      <ConfigProvider locale={enUS}>
        <DatePicker />
      </ConfigProvider>
    );

    expect(component.find('.arco-picker-start-time')[0].getAttribute('placeholder')).toBe(
      enUS.DatePicker.placeholder.date
    );
  });

  it('zhCN placeholder correctly', () => {
    const component = render(
      <ConfigProvider locale={zhCN}>
        <DatePicker />
      </ConfigProvider>
    );

    expect(component.find('.arco-picker-start-time')[0].getAttribute('placeholder')).toBe(
      zhCN.DatePicker.placeholder.date
    );
  });

  it('renders the Hindi placeholder and month before year', () => {
    const { getByPlaceholderText, find } = render(
      <ConfigProvider locale={hiIN}>
        <DatePicker defaultPickerValue="2025-09-15" />
      </ConfigProvider>
    );

    fireEvent.click(getByPlaceholderText('तिथि चुनें'));

    expect(Array.from(find('.arco-picker-header-label'), (label) => label.textContent)).toEqual([
      'सित.',
      '2025',
    ]);
  });

  it.each([false, true])('renders the Hindi Calendar heading with panel=%s', (panel) => {
    const { getByText } = render(
      <ConfigProvider locale={hiIN}>
        <Calendar defaultValue="2025-09-15" panel={panel} />
      </ConfigProvider>
    );

    expect(getByText('सित. 2025')).toBeInTheDocument();
  });
});
