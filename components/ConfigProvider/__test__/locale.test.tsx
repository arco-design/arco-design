import React from 'react';
import { fireEvent, render } from '../../../tests/util';
import ConfigProvider from '..';
import enUS from '../../locale/en-US';
import hiIN from '../../locale/hi-IN';
import ptBR from '../../locale/pt-BR';
import zhCN from '../../locale/zh-CN';
import mountTest from '../../../tests/mountTest';
import Calendar from '../../Calendar';
import ColorPicker from '../../ColorPicker';
import DatePicker from '../../DatePicker';
import Form from '../../Form';
import Input from '../../Input';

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

  it('opens the ColorPicker in Brazilian Portuguese', () => {
    const { find, getByText } = render(
      <ConfigProvider locale={ptBR}>
        <ColorPicker showHistory showPreset mode={['single', 'gradient']} defaultValue="#165DFF" />
      </ConfigProvider>
    );

    fireEvent.click(find('.arco-color-picker')[0]);

    ['Cores recentes', 'Vazio', 'Cores predefinidas', 'Cor única', 'Gradiente'].forEach((text) => {
      expect(getByText(text)).toBeInTheDocument();
    });
  });

  it('shows form errors in Brazilian Portuguese', async () => {
    const formRef = React.createRef<any>();
    const { findByText } = render(
      <ConfigProvider locale={ptBR}>
        <Form ref={formRef}>
          <Form.Item label="Nome" field="Nome" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
        </Form>
      </ConfigProvider>
    );

    formRef.current.validate().catch(() => {});

    expect(await findByText('Nome é obrigatório')).toBeInTheDocument();
  });
});
