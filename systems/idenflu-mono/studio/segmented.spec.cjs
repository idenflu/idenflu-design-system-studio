const { test, expect } = require('@playwright/test');

test('Segmented has its own document with working selection and disabled options', {tag:'@mobile'}, async ({page, isMobile}) => {
  await page.goto('/systems/idenflu-mono/index.html#/components/buttons');
  if (isMobile) await page.getByRole('button', {name:'메뉴', exact:true}).click();
  const menu = page.getByRole('navigation', {name:'문서 탐색'});
  await menu.getByRole('link', {name:'Segmented', exact:true}).click();
  await expect(page.getByRole('heading', {level:1, name:'Segmented'})).toBeVisible();

  const views = page.getByRole('group', {name:'보기 방식', exact:true});
  await expect(views.getByRole('button', {name:'목록'})).toHaveAttribute('aria-pressed', 'true');
  await views.getByRole('button', {name:'격자'}).click();
  await expect(views.getByRole('button', {name:'격자'})).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('status').filter({hasText:'격자 보기를 선택했습니다.'})).toBeVisible();
  await expect(page.getByRole('group', {name:'조회 기간'}).getByRole('button', {name:'주간'})).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('group', {name:'비활성 보기 방식'}).getByRole('button', {name:'목록'})).toBeDisabled();
  await expect(page.getByRole('region', {name:'React 사용 예시 코드'})).toContainText('<Segmented');
});
