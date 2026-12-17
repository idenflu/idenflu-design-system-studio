const { test, expect } = require('@playwright/test');

// Each row names the box that draws the field surface and the package values it reads for read-only text and its normal background.
for (const [route, label, container, textColor, background] of [
  ['text-fields', '읽기 전용', '.idsField-input', 'var(--text-disabled)', 'var(--surface-raised)'],
  ['number-fields', '읽기 전용', '.idsField-group', 'var(--text-disabled)', 'var(--field-group-background, var(--surface-raised))'],
  ['date-picker', '읽기 전용 날짜', '.idsDatePicker-group', 'var(--text-disabled)', 'var(--surface-raised)'],
  ['time-picker', '읽기 전용 시간', '.idsDatePicker-group', 'var(--text-disabled)', 'var(--surface-raised)'],
  ['datetime-picker', '읽기 전용 일시', '.idsDatePicker-group', 'var(--text-disabled)', 'var(--surface-raised)'],
  ['select', '읽기 전용 검색 선택', '.idsSelect-searchControl', 'var(--disabled-text, var(--text-disabled))', 'var(--field-background, var(--surface-raised))'],
]) {
  test(`read-only ${route} keeps its normal background and muted text @mobile @theme`, async ({ page }) => {
    await page.goto(`/systems/idenflu-mono/index.html#/components/${route}`);
    const field = page.getByRole(route === 'select' ? 'combobox' : route === 'number-fields' ? 'spinbutton' : 'textbox', { name: label, exact: true });
    await field.scrollIntoViewIfNeeded();
    await expect(field).toHaveAttribute('readonly', '');
    const actual = await field.evaluate((el, {selector, textColor, background}) => {
      const box = el.closest(selector);
      if (!box) throw new Error(`${selector} does not contain the read-only field`);
      const probe = document.createElement('span');
      probe.style.color = textColor;
      probe.style.backgroundColor = background;
      (box === el ? box.parentElement : box).appendChild(probe);
      const result = { color: getComputedStyle(el).color, background: getComputedStyle(box).backgroundColor, expectedColor: getComputedStyle(probe).color, expectedBackground: getComputedStyle(probe).backgroundColor };
      probe.remove();
      return result;
    }, {selector:container, textColor, background});
    expect(actual.color).toBe(actual.expectedColor);
    expect(actual.background).toBe(actual.expectedBackground);
    await field.focus();
    await expect(field).toBeFocused();
  });
}
