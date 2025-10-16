import React, { useState, useEffect } from 'react';
import { Card, Button, ProgressBar, Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogClose } from './components/aily';
import { ItemType, Customer, GameState } from './types';
import { ITEMS, generateCustomer, formatTime, calculatePrice } from './utils/gameUtils';
import CustomerSlot from './components/CustomerSlot';
import ItemCard from './components/ItemCard';

type Inventory = Record<ItemType, number>;

const BangbangStoreGame = () => {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [timeLeft, setTimeLeft] = useState(60);
  const [gold, setGold] = useState(0);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selectedItem, setSelectedItem] = useState<ItemType | null>(null);
  const [cooldowns, setCooldowns] = useState<Record<ItemType, number>>({
    '狂雷运动饮料': 0,
    '周小六钢笔': 0,
    '我雷个豆': 0
  });
  const [playerMessage, setPlayerMessage] = useState<string | null>(null);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [round, setRound] = useState(1);
  const [inventory, setInventory] = useState<Inventory>({
    '狂雷运动饮料': 0,
    '周小六钢笔': 0, 
    '我雷个豆': 0
  });

  // 初始化游戏
  const startGame = () => {
    setGameState('playing');
    setTimeLeft(60);
    setGold(0);
    setCustomers([]);
    setRound(1);
    setCooldowns({
      '狂雷运动饮料': 0,
      '周小六钢笔': 0,
      '我雷个豆': 0
    });
    setInventory({
      '狂雷运动饮料': 0,
      '周小六钢笔': 0, 
      '我雷个豆': 0
    });
  };

  // 处理物品准备
  const prepareItem = (item: ItemType) => {
    if (cooldowns[item] > 0 || gameState !== 'playing') return;
    
    setCooldowns(prev => ({
      ...prev,
      [item]: 5
    }));
    
    // 5秒后增加库存
    setTimeout(() => {
      setInventory(prev => ({
        ...prev,
        [item]: prev[item] + 1
      }));
    }, 5000);
  };

  // 服务顾客
  const serveCustomer = (customerId: number) => {
    if (!selectedItem || gameState !== 'playing' || inventory[selectedItem] <= 0) return;
    
    const customerIndex = customers.findIndex(c => c.id === customerId);
    if (customerIndex === -1 || customers[customerIndex].itemNeeded !== selectedItem) return;
    
    const price = calculatePrice(selectedItem);
    
    // 先显示广告语
    let itemMessage = '';
    if (selectedItem === '狂雷运动饮料') {
      itemMessage = '狂雷运动饮料，爆发你的洪荒之力';
    } else if (selectedItem === '周小六钢笔') {
      itemMessage = '我扎死你';
    } else if (selectedItem === '我雷个豆') {
      itemMessage = '我雷个豆，天天吃回扣';
    }
    
    setPlayerMessage(itemMessage);
    
    // 2秒后显示价格
    setTimeout(() => {
      setPlayerMessage(`收到 ${price} 元`);
      setGold(prev => prev + price);
      setInventory(prev => ({
        ...prev,
        [selectedItem]: prev[selectedItem] - 1
      }));
      
      // 移除顾客
      setCustomers(prev => prev.filter(c => c.id !== customerId));
      setSelectedItem(null);
      
      // 如果价格低则显示生气消息
      if (price < 6) {
        setTimeout(() => {
          setPlayerMessage('你是穷光蛋吗？');
          setTimeout(() => setPlayerMessage(null), 2000);
        }, 2000);
      } else {
        setTimeout(() => setPlayerMessage(null), 2000);
      }
    }, 2000);
  };

  // 更新冷却时间
  useEffect(() => {
    if (gameState !== 'playing') return;
    
    const timer = setInterval(() => {
      setCooldowns(prev => {
        const newCooldowns = {...prev};
        Object.keys(newCooldowns).forEach(item => {
          if (newCooldowns[item as ItemType] > 0) {
            newCooldowns[item as ItemType] -= 1;
          }
        });
        return newCooldowns;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [gameState]);

  // 回合计时器
  useEffect(() => {
    if (gameState !== 'playing') return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setGameState('roundEnd');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [gameState]);

  // 生成顾客
  useEffect(() => {
    if (gameState !== 'playing' || customers.length >= 3) return;
    
    const customerTimer = setInterval(() => {
      if (customers.length < 3) {
        setCustomers(prev => [...prev, generateCustomer(prev.length)]);
      }
    }, 5000);
    
    return () => clearInterval(customerTimer);
  }, [customers.length, gameState]);

  // 开始新回合
  const startNewRound = () => {
    setGameState('playing');
    setTimeLeft(60);
    setCustomers([]);
    setRound(prev => prev + 1);
    setCooldowns({
      '狂雷运动饮料': 0,
      '周小六钢笔': 0,
      '我雷个豆': 0
    });
    setInventory({
      '狂雷运动饮料': 0,
      '周小六钢笔': 0, 
      '我雷个豆': 0
    });
  };

  return (
    <div style={{ minHeight: '75vh', background: 'linear-gradient(135deg, #eef2ff 0%, #e0c3fc 100%)', padding: '2rem' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* 游戏标题和状态栏 */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#312e81' }}>棒棒小卖部</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Card>
              <span role="img" aria-label="gold" style={{ marginRight: '0.5rem', color: '#eab308' }}>💰</span>
              <span style={{ fontWeight: 'bold' }}>{gold} 金币</span>
            </Card>
            <Card>
              <span role="img" aria-label="round" style={{ marginRight: '0.5rem', color: '#3b82f6' }}>⏱️</span>
              <span style={{ fontWeight: 'bold' }}>第 {round} 回合</span>
            </Card>
            <Button onClick={() => setIsHelpOpen(true)}>游戏规则</Button>
          </div>
        </div>

        {/* 倒计时条 */}
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#334155' }}>剩余时间</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#334155' }}>{formatTime(timeLeft)}</span>
          </div>
          <ProgressBar value={(timeLeft / 60) * 100} />
        </div>

        {/* 小卖部场景 */}
        <Card style={{ position: 'relative', background: 'linear-gradient(90deg, #fef3c7 0%, #fff7ed 100%)', padding: '1rem', marginBottom: '2rem', height: '320px', overflow: 'hidden' }}>
          {/* 玩家角色 */}
          <div style={{ position: 'absolute', bottom: '1rem', left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}>
            <div style={{ width: '64px', height: '64px', background: '#60a5fa', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '2rem' }}>👨‍🍳</span>
            </div>
            {/* 玩家对话气泡 */}
            {playerMessage && (
              <div style={{ position: 'absolute', left: '72px', top: '0', background: '#fff', padding: '0.5rem 1rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', whiteSpace: 'nowrap' }}>
                <div style={{ fontSize: '0.95rem', fontWeight: 'bold', color: '#444' }}>{playerMessage}</div>
              </div>
            )}
          </div>
          {/* 顾客区域 */}
          <div style={{ display: 'flex', justifyContent: 'space-between', height: '60%', position: 'relative', zIndex: 10 }}>
            {[0, 1, 2].map(position => (
              <CustomerSlot
                key={position}
                position={position}
                customer={customers.find(c => c.position === position)}
                selectedItem={selectedItem}
                onServe={serveCustomer}
              />
            ))}
          </div>
          {/* 游戏状态提示 */}
          {gameState === 'idle' && (
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 20 }}>
              <div style={{ background: '#fff', padding: '2rem', borderRadius: '16px', textAlign: 'center', maxWidth: '350px' }}>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '1rem' }}>欢迎来到棒棒小卖部！</h2>
                <p style={{ marginBottom: '1.5rem', color: '#475569' }}>准备好经营你的小卖部了吗？点击开始按钮迎接第一位顾客吧！</p>
                <Button onClick={startGame} style={{ width: '100%' }}>开始游戏</Button>
              </div>
            </div>
          )}
          {gameState === 'roundEnd' && (
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 20 }}>
              <div style={{ background: '#fff', padding: '2rem', borderRadius: '16px', textAlign: 'center', maxWidth: '350px' }}>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '1rem' }}>第 {round} 回合结束！</h2>
                <p style={{ marginBottom: '1rem', color: '#475569' }}>本回合你赚取了 <span style={{ fontWeight: 'bold', color: '#eab308' }}>{gold} 金币</span></p>
                <Button onClick={startNewRound} style={{ width: '100%' }}>开始第 {round + 1} 回合</Button>
              </div>
            </div>
          )}
        </Card>

        {/* 物品栏 */}
        <Card>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '1rem' }}>商品库存</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
            {ITEMS.map(item => (
              <ItemCard
                key={item}
                item={item}
                cooldown={cooldowns[item]}
                isSelected={selectedItem === item}
                inventory={inventory[item]}
                onPrepare={() => prepareItem(item)}
                onSelect={() => setSelectedItem(item)}
              />
            ))}
          </div>
        </Card>
      </div>

      {/* 游戏规则模态框 */}
      <Dialog open={isHelpOpen} onOpenChange={setIsHelpOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>棒棒小卖部游戏规则</DialogTitle>
            <DialogDescription>
              欢迎来到棒棒小卖部！以下是游戏玩法说明：
            </DialogDescription>
          </DialogHeader>
          <div style={{ marginTop: '1rem' }}>
            <div>
              <h4 style={{ fontWeight: 'bold' }}>游戏目标</h4>
              <p>在每回合60秒内，尽可能服务更多顾客，赚取金币！</p>
            </div>
            <div>
              <h4 style={{ fontWeight: 'bold' }}>游戏流程</h4>
              <ol>
                <li>顾客会随机出现在三个位置之一</li>
                <li>顾客头顶会显示他们需要的商品</li>
                <li>点击商品进行准备（需要5秒冷却时间）</li>
                <li>准备好商品后，点击商品选中它</li>
                <li>点击顾客将商品卖给他们</li>
                <li>根据商品获得随机金币</li>
              </ol>
            </div>
            <div>
              <h4 style={{ fontWeight: 'bold' }}>特殊机制</h4>
              <p>如果顾客支付少于6金币，老板会生气地说："你是穷光蛋吗？"</p>
            </div>
          </div>
          <DialogClose>
            <Button style={{ marginTop: '1rem', width: '100%' }}>开始游戏</Button>
          </DialogClose>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BangbangStoreGame;