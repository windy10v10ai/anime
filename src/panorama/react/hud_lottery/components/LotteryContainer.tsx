import React, { useState } from 'react';
import LotteryRow from './LotteryRow';

interface ContentPanelProps {
  isCollapsed: boolean;
  onOpenMember?: () => void;
}

const rowStyle: Partial<VCSSStyleDeclaration> = {
  // 位置
  padding: '5px',
  horizontalAlign: 'center',
  verticalAlign: 'center',
  flowChildren: 'down',
};

const titleStyle: Partial<VCSSStyleDeclaration> = {
  horizontalAlign: 'center', // 标题居中
  fontSize: '24px',
  color: 'gradient(linear, 0% 0%, 0% 100%, from(#FFFFFF), color-stop(0.6, #FFE982), to(#CA8E25))',

  textOverflow: 'shrink',
  textAlign: 'center',
  fontWeight: 'bold', // 粗体
};

const LotteryContainer: React.FC<ContentPanelProps> = ({ isCollapsed, onOpenMember }) => {
  const [showDotaIcons, setShowDotaIcons] = useState(false);
  const containerStyle: Partial<VCSSStyleDeclaration> = {
    // 位置
    marginTop: '120px',
    padding: '30px',
    horizontalAlign: 'center',
    verticalAlign: 'top',
    visibility: isCollapsed ? 'collapse' : 'visible',
    flowChildren: 'down',

    // 样式
    border: '2px solid #ffd700',
    borderRadius: '5px',
    boxShadow: 'inset 0 0 1px #62758B',
  };

  return (
    <Panel style={containerStyle} className="content-container">
      <Panel className="ability-lottery-header">
        <Label style={titleStyle} text={$.Localize('#lottery_active_ability_title')} />
        <Button
          className={`ability-lottery-icon-mode${showDotaIcons ? ' is-dota' : ''}`}
          onactivate={() => setShowDotaIcons((current) => !current)}
        >
          <Label text={showDotaIcons ? 'DOTA' : 'ANIME'} />
        </Button>
      </Panel>
      <Panel style={rowStyle}>
        <LotteryRow
          type="abilityActive"
          onOpenMember={onOpenMember}
          showDotaIcons={showDotaIcons}
        />
      </Panel>
      <Panel style={rowStyle}>
        <Label style={titleStyle} text={$.Localize('#lottery_passive_ability_title')} />
        <LotteryRow
          type="abilityPassive"
          onOpenMember={onOpenMember}
          showDotaIcons={showDotaIcons}
        />
        <LotteryRow
          type="abilityPassive2"
          onOpenMember={onOpenMember}
          showDotaIcons={showDotaIcons}
        />
      </Panel>
    </Panel>
  );
};

export default LotteryContainer;
