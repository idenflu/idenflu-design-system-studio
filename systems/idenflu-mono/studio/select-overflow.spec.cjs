const {test,expect}=require('@playwright/test');
const url='/systems/idenflu-mono/index.html#/components/select';
function section(page,title) { return page.locator('.react-studio-section').filter({has:page.getByRole('heading',{name:title,exact:true})}); }
async function size(control) {return control.evaluate(node=>({width:node.getBoundingClientRect().width,height:node.getBoundingClientRect().height}));}
async function noOverflow(control) {
  await expect.poll(()=>control.evaluate(node=>node.scrollWidth<=node.clientWidth+1)).toBe(true);
}

test('Select options use distinct selected, active, hovered and pressed backgrounds', {tag:['@mobile','@theme']}, async({page, isMobile})=>{
  await page.goto(url);
  const trigger = section(page,'기본 선택').getByRole('combobox',{name:/^담당 팀:/});
  await trigger.press('ArrowDown');
  const list = page.getByRole('listbox',{name:'담당 팀',exact:true});
  const colors = await list.evaluate(element => {
    const probe = document.createElement('span');
    element.appendChild(probe);
    const styles = getComputedStyle(probe);
    const tokens = ['selected', 'selected-hover', 'hover', 'pressed'];
    const resolved = Object.fromEntries(tokens.map(token => {
      probe.style.backgroundColor = `var(--surface-${token})`;
      return [token, styles.backgroundColor];
    }));
    probe.remove();
    return resolved;
  });
  expect(new Set(Object.values(colors)).size).toBe(4);
  const selected = list.getByRole('option',{name:'디자인',exact:true});
  const next = list.getByRole('option',{name:'개발',exact:true});
  const disabled = list.getByRole('option',{name:'운영',exact:true});
  await expect(selected).toHaveAttribute('data-active','');
  await expect(selected).toHaveCSS('background-color', colors['selected-hover']);
  await trigger.press('ArrowDown');
  await expect(next).toHaveAttribute('data-active','');
  await expect(next).toHaveCSS('background-color', colors.pressed);
  await expect(selected).toHaveCSS('background-color', colors.selected);

  if (!isMobile) {
    await next.hover();
    await expect(next).toHaveCSS('background-color', colors.hover);
    await disabled.hover();
    await expect(disabled).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
    await expect(next).toHaveAttribute('data-active','');
    await selected.hover();
    await expect(selected).toHaveCSS('background-color', colors.hover);
    await page.mouse.move(0, 0);
  }
  await trigger.press('Escape');

  const multiTrigger = section(page,'복수 선택').getByRole('combobox',{name:/^검색 없는 복수 선택:/});
  await multiTrigger.press('ArrowDown');
  const multiList = page.getByRole('listbox',{name:'검색 없는 복수 선택',exact:true});
  const multiSelected = multiList.getByRole('option',{name:'디자인',exact:true});
  await expect(multiSelected).toHaveAttribute('aria-selected','true');
  await expect(multiSelected).toHaveAttribute('data-active','');
  await expect(multiSelected).toHaveCSS('background-color', colors['selected-hover']);
  if (!isMobile) {
    await multiSelected.hover();
    await expect(multiSelected).toHaveCSS('background-color', colors['selected-hover']);
    await page.mouse.down();
    await expect(multiSelected).toHaveCSS('background-color', colors.pressed);
    await page.mouse.up();
    await expect(multiSelected).toHaveAttribute('aria-selected','false');
  }
});

test('selection indicators precede the option text in both modes', {tag:['@mobile','@theme']}, async({page})=>{
  await page.goto(url);
  const trigger=section(page,'기본 선택').getByRole('combobox',{name:/^담당 팀:/});
  await trigger.focus();
  await trigger.press('ArrowDown');
  const list=page.getByRole('listbox',{name:'담당 팀',exact:true});
  const selected=list.getByRole('option',{name:'디자인',exact:true});
  const unselected=list.getByRole('option',{name:'개발',exact:true});
  const disabled=list.getByRole('option',{name:'운영',exact:true});
  await expect(selected.locator('input[type="checkbox"]')).toBeChecked();
  await expect(unselected.locator('input[type="checkbox"]')).not.toBeChecked();
  await expect(disabled.locator('input[type="checkbox"]')).toBeDisabled();
  await expect(list.getByRole('checkbox')).toHaveCount(0);
  const mark=await selected.locator('.idsSelection-indicator').boundingBox();
  const label=await selected.locator('.idsSelect-optionLabel').boundingBox();
  expect(mark.x+mark.width).toBeLessThan(label.x);
  await noOverflow(list);
  await trigger.press('End');
  await trigger.press('Enter');
  await expect(trigger).toHaveAccessibleName('담당 팀: 마케팅');
  await expect(trigger).toBeFocused();

  const iconTrigger=page.getByRole('combobox',{name:/^담당 팀 · 설명:/});
  await iconTrigger.click();
  const iconList=page.getByRole('listbox',{name:'담당 팀 · 설명',exact:true});
  const checked=iconList.getByRole('option',{selected:true});
  const unchecked=iconList.getByRole('option',{name:/^브랜드 디자인/});
  await expect(checked.locator('.idsSelect-optionCheck')).toBeVisible();
  await expect(unchecked.locator('.idsSelect-optionCheck')).toBeHidden();
  await expect(iconList.locator('input[type="checkbox"]')).toHaveCount(0);
  const icon=await checked.locator('.idsSelect-optionCheck').boundingBox();
  const iconLabel=await checked.locator('.idsSelect-optionLabel').boundingBox();
  const otherLabel=await unchecked.locator('.idsSelect-optionLabel').boundingBox();
  expect(icon.x+icon.width).toBeLessThan(iconLabel.x);
  expect(iconLabel.x).toBe(otherLabel.x);
  await noOverflow(iconList);
});

test('ten selected items keep plain and inline field dimensions and all options remain editable',{tag:['@mobile','@theme']},async({page})=>{
  await page.goto(url);
  const plain=section(page,'복수 선택'),inline=section(page,'태그형 복수 선택');
  const controls=[...await plain.locator('.idsSelect-trigger').all(),...await inline.locator('.idsSelect-inlineControl').all()];
  const initial=await Promise.all(controls.map(size));
  await plain.getByRole('button',{name:'복수 선택 10개 모두 선택',exact:true}).click();
  await inline.getByRole('button',{name:'태그형 복수 선택 10개 모두 선택',exact:true}).click();
  for(let i=0;i<controls.length;i++) {
    expect(await size(controls[i])).toEqual(initial[i]);
    await noOverflow(controls[i]);
  }
  for(const label of ['참여 팀','검색 없는 태그 선택']) {
    const trigger=inline.getByRole('combobox',{name:new RegExp(`^${label}:`)});
    const root=trigger.locator('../..'),control=trigger.locator('..');
    const tags=control.locator('.idsSelect-tags');
    const more=tags.getByRole('button',{name:/더 보기$/});
    await expect(more).toBeVisible();
    const count=await tags.locator('.idsSelect-tag').count();
    expect(count).toBeLessThan(10);
    await expect(more).toHaveText(`+${10-count}개`);
    expect(await root.locator('select').evaluate(node=>node.selectedOptions.length)).toBe(10);
    await noOverflow(tags);
    await more.click();
    const list=root.locator('.idsSelect-options');
    await expect(list.getByRole('option')).toHaveCount(10);
    await expect(list.locator('[aria-selected="true"]')).toHaveCount(10);
    await list.getByRole('option',{name:'고객 지원',exact:true}).click();
    await trigger.press('Escape');
    expect(await root.locator('select').evaluate(node=>node.selectedOptions.length)).toBe(9);
    await expect(trigger).not.toHaveAttribute('aria-label',/고객 지원/);
    await noOverflow(control);
  }
  await inline.getByRole('button',{name:'태그형 복수 선택 초기화',exact:true}).click();
  await expect(inline.locator('button.idsSelect-more')).toHaveCount(0);
  for(let i=2;i<controls.length;i++) expect(await size(controls[i])).toEqual(initial[i]);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth)).toBe(false);
});

test('responsive tags refit after resizing and move focus away from a tag that becomes hidden',{tag:['@mobile','@theme']},async({page})=>{
  await page.setViewportSize({width:1280,height:900});
  await page.goto(url);
  const inline=section(page,'태그형 복수 선택');
  await inline.getByRole('button',{name:'태그형 복수 선택 10개 모두 선택',exact:true}).click();
  const trigger=inline.getByRole('combobox',{name:/^참여 팀:/});
  const control=trigger.locator('..'),tags=control.locator('.idsSelect-tags');
  await expect(tags.locator('button.idsSelect-more')).toBeVisible();
  const wideCount=await tags.locator('.idsSelect-tag').count();
  const rendered=tags.locator('.idsSelect-tag').first();
  const metric=tags.locator('[data-tag-metric]').first();
  await expect(rendered).toHaveCSS('display','flex');
  await expect(metric).toHaveCSS('display','flex');
  expect((await rendered.boundingBox()).width).toBeCloseTo((await metric.boundingBox()).width);
  const original=await size(control);
  await tags.locator('.idsSelect-tag .idsChip-remove').last().focus();
  await page.setViewportSize({width:320,height:740});
  await expect.poll(()=>tags.locator('.idsSelect-tag').count()).toBeLessThan(wideCount);
  await expect(trigger).toBeFocused();
  expect((await size(control)).height).toBe(original.height);
  await noOverflow(tags);
  await page.setViewportSize({width:1280,height:900});
  await expect.poll(()=>tags.locator('.idsSelect-tag').count()).toBe(wideCount);
  expect(await size(control)).toEqual(original);
});

test('tag summary follows size tokens and larger type without a scrollbar',{tag:['@mobile','@theme']},async({page})=>{
  await page.goto(url);
  const inline=section(page,'태그형 복수 선택');
  const trigger=inline.getByRole('combobox',{name:/^참여 팀:/});
  const root=trigger.locator('../..'),control=trigger.locator('..');
  await inline.getByRole('button',{name:'태그형 복수 선택 10개 모두 선택',exact:true}).click();
  for(const token of ['sm','md','lg']) {
    await root.evaluate((node,value)=>node.setAttribute('data-size',value),token);
    const reference=page.getByRole('combobox',{name:new RegExp(`^${token.toUpperCase()} 선택:`)});
    await expect.poll(async()=>Math.abs((await size(control)).height-(await size(reference)).height)).toBeLessThan(1);
    await noOverflow(control.locator('.idsSelect-tags'));
    const chips=control.locator('.idsSelect-tag');
    await expect(control.locator('button.idsSelect-more')).toHaveText(`+${10-await chips.count()}개`);
  }
  await page.evaluate(()=>window.IdenfluPreferences.set({fontSize:18,controlHeight:48,spacing:150}));
  const reference=page.getByRole('combobox',{name:/^LG 선택:/});
  await expect.poll(async()=>Math.abs((await size(control)).height-(await size(reference)).height)).toBeLessThan(1);
  await noOverflow(control.locator('.idsSelect-tags'));
});
