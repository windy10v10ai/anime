import React, { useEffect, useRef, useState } from 'react';
import { colors } from '../colors';
import { getDotaIconPath } from '../dota-icons';
import { AbilityItemType } from '../../../../common/dto/lottery';
interface LotteryAbilityItemProps {
  level: number;
  name: string;
  type: AbilityItemType;
  pickedAbilityName: string | undefined;
  showDotaIcons: boolean;
}
const itemStyle: Partial<VCSSStyleDeclaration> = {
  width: '80px',
  height: '80px',
  margin: '16px',
};
const iconStyle: Partial<VCSSStyleDeclaration> = {
  width: '100%',
  height: '100%',
  borderRadius: '5px',
};

const getBoxColor = (level: number) => {
  switch (level) {
    case 1:
      return colors.tier1;
    case 2:
      return colors.tier2;
    case 3:
      return colors.tier3;
    case 4:
      return colors.tier4;
    case 5:
      return colors.tier5;
    default:
      return colors.tier1;
  }
};

const LotteryAbilityItem: React.FC<LotteryAbilityItemProps> = ({
  level,
  name,
  type,
  pickedAbilityName,
  showDotaIcons,
}) => {
  const image = useRef<ImagePanel>(null);
  const [dotaIconLoaded, setDotaIconLoaded] = useState(false);
  const dotaIconPath = getDotaIconPath(name);

  useEffect(() => {
    if (showDotaIcons && dotaIconPath && !dotaIconLoaded) {
      image.current?.SetImage(dotaIconPath);
    }
  }, [showDotaIcons, dotaIconPath, dotaIconLoaded]);

  // Tier5 使用彩虹色动画，不需要固定颜色的 box-shadow
  const imageStyle =
    level === 5
      ? {
          borderRadius: '5px',
        }
      : {
          boxShadow: `0 0 5px ${getBoxColor(level)}`,
          borderRadius: '5px',
        };

  const handleClick = () => {
    GameEvents.SendCustomGameEventToServer('lottery_pick_ability', {
      name,
      type,
      level,
    });
  };

  let className = 'BrightHover';

  if (pickedAbilityName === name) {
    className = 'Bright';
  } else if (pickedAbilityName) {
    className = 'Darker';
  }

  // Tier5 添加彩虹色动画类
  if (level === 5) {
    className = className ? `${className} rainbow-glow` : 'rainbow-glow';
  }

  return (
    <Panel style={{ ...itemStyle, ...imageStyle }} className={className} onactivate={handleClick}>
      <DOTAAbilityImage abilityname={name} style={iconStyle} showtooltip={true} />
      <Image
        ref={image}
        hittest={false}
        style={{ ...iconStyle, opacity: showDotaIcons && dotaIconLoaded ? '1' : '0' }}
        on-ui-ImageLoaded={() => setDotaIconLoaded(true)}
      />
    </Panel>
  );
};

export default LotteryAbilityItem;
