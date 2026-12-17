import { useState } from "react";
import { Box, Button, CodeBlock } from "@idenflu/mono-react";

/** Matches saveButtonCode below so the copied module behaves like this demo. */
export const ButtonLoadingDemos = () => {
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(0);

  const save = () => {
    setLoading(true);
    window.setTimeout(() => {
      setSaved((count) => count + 1);
      setLoading(false);
    }, 1000);
  };

  return (
    <Box display="grid" gap={16} minWidth={0}>
      <h3 className="react-studio-example-title">처리 중 중복 실행 막기</h3>
      <Box display="flex" flexWrap="wrap" alignItems="center" gap={12}>
        <Button loading={loading} onClick={save}>
          저장하기
        </Button>
        <p role="status" aria-label="저장 상태">
          {loading
            ? "저장하는 중입니다."
            : saved
            ? `${saved}번 저장했습니다.`
            : ""}
        </p>
      </Box>
      <CodeBlock code={saveButtonCode} language="tsx" copy aria-label="저장 버튼 예제 코드" />
    </Box>
  );
};

const saveButtonCode = `import { useState } from 'react';
import { Box, Button } from '@idenflu/mono-react';
import '@idenflu/mono-react/styles.css';

export function SaveButtonExample() {
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(0);

  // loading 동안 Button이 비활성화되므로 저장 중에 다시 눌러도 실행되지 않습니다.
  const save = () => {
    setLoading(true);
    window.setTimeout(() => {
      setSaved((count) => count + 1);
      setLoading(false);
    }, 1000);
  };

  return (
    <Box display="flex" flexWrap="wrap" alignItems="center" gap={12}>
      <Button loading={loading} onClick={save}>
        저장하기
      </Button>
      <p role="status" aria-label="저장 상태">
        {loading ? '저장하는 중입니다.' : saved ? \`\${saved}번 저장했습니다.\` : ''}
      </p>
    </Box>
  );
}`;
