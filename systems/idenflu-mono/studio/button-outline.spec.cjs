const {test,expect}=require('@playwright/test');

test('outline buttons keep semantic colors, keyboard focus and disabled behavior',{tag:['@theme','@mobile']},async({page,isMobile})=>{
  const logs=[];
  page.on('console',message=>logs.push(message.text()));
  await page.goto('/systems/idenflu-mono/index.html#/components/buttons');
  const section=name=>page.locator('.idenflu-mono-section').filter({has:page.getByRole('heading',{name,exact:true})});
  const primary=section('기본 버튼').getByRole('button',{name:'outline',exact:true});
  const danger=section('색상').getByRole('button',{name:'danger',exact:true});
  const disabled=page.getByRole('group',{name:'Outline 버튼 상태',exact:true}).locator('button:disabled').first();
  const colors=await page.evaluate(()=>{
    const probe=document.createElement('span');document.body.append(probe);
    const resolve=token=>{probe.style.color=`var(${token})`;return getComputedStyle(probe).color;};
    const values={primary:resolve('--primary'),danger:resolve('--danger'),primaryBorder:resolve('--border-accent'),dangerBorder:resolve('--border-danger'),disabledBorder:resolve('--border-disabled'),hover:resolve('--surface-hover')};
    probe.remove();return values;
  });
  await expect(primary).toHaveCSS('color',colors.primary);
  await expect(danger).toHaveCSS('color',colors.danger);
  for(const [button,border] of [[primary,colors.primaryBorder],[danger,colors.dangerBorder]]){
    await expect(button).toHaveClass(/\bidsButton-outline\b/);
    await expect(button).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
    expect(await button.getAttribute('appearance')).toBeNull();
    await expect(button).toHaveCSS('box-shadow',`${border} 0px 0px 0px 1px inset`);
  }
  expect(colors.primaryBorder).not.toBe(colors.dangerBorder);
  await expect(danger).toHaveClass(/\bidsButton-danger\b/);
  const idleShadow=await danger.evaluate(el=>getComputedStyle(el).boxShadow);
  await danger.focus();
  await expect(danger).toBeFocused();
  expect(await danger.evaluate(el=>getComputedStyle(el).boxShadow)).not.toBe(idleShadow);
  await page.keyboard.press('Enter');
  await expect.poll(()=>logs).toContain('danger 버튼을 눌렀습니다.');
  await page.keyboard.press('Tab');await expect(disabled).not.toBeFocused();
  await expect(disabled).toBeDisabled();
  await expect(disabled).toHaveCSS('box-shadow',`${colors.disabledBorder} 0px 0px 0px 1px inset`);
  if(!isMobile){
    await danger.hover();await expect(danger).toHaveCSS('background-color',colors.hover);
    const idle=await disabled.evaluate(el=>{const s=getComputedStyle(el);return[s.color,s.backgroundColor,s.boxShadow];});
    await disabled.hover();
    expect(await disabled.evaluate(el=>{const s=getComputedStyle(el);return[s.color,s.backgroundColor,s.boxShadow];})).toEqual(idle);
  }
  await disabled.click({force:true});
  // A later enabled click proves events are flowing, so the disabled handler really did not run.
  await page.getByRole('group',{name:'Outline 버튼 상태',exact:true}).locator('button:enabled').click();
  await expect.poll(()=>logs).toContain('Outline 버튼을 실행했습니다.');
  expect(logs).not.toContain('비활성 버튼은 실행되지 않습니다.');
});
