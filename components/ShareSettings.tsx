import React, { useState, useEffect } from 'react';
import { Video } from '@/pages/Home';
import { toast } from 'sonner';

interface ShareSettingsProps {
  video: Video;
  onClose: () => void;
  onUpdate: (video: Video) => void;
  generateShareLink: (id: string) => string;
}

const ShareSettings: React.FC<ShareSettingsProps> = ({ 
  video, 
  onClose, 
  onUpdate,
  generateShareLink
}) => {
  const [isShared, setIsShared] = useState(video.isShared);
  const [password, setPassword] = useState(video.password || '');
  const [shareLink, setShareLink] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // 生成分享链接
  useEffect(() => {
    setShareLink(generateShareLink(video.id));
  }, [video.id, generateShareLink]);

  // 保存分享设置
  const handleSave = () => {
    const updatedVideo: Video = {
      ...video,
      isShared,
      password: password || null
    };
    
    onUpdate(updatedVideo);
    
    if (isShared) {
      toast.success('分享设置已保存！');
    } else {
      toast.success('已取消分享！');
    }
    
    onClose();
  };

  // 复制分享链接
  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink)
      .then(() => toast.success('链接已复制到剪贴板！'))
      .catch(() => toast.error('复制失败，请手动复制'));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">分享设置</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            aria-label="关闭"
          >
            <i className="fa-solid fa-times text-xl"></i>
          </button>
        </div>
        
        <div className="space-y-4">
          {/* 视频标题 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              视频标题
            </label>
            <p className="text-gray-900 dark:text-white">{video.title}</p>
          </div>
          
          {/* 启用分享 */}
          <div className="flex items-center justify-between">
            <label className="text-gray-700 dark:text-gray-300">
              启用分享
            </label>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isShared}
                onChange={(e) => setIsShared(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 dark:peer-focus:ring-blue-400 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600 dark:peer-checked:bg-blue-500"></div>
            </label>
          </div>
          
          {/* 密码保护 */}
          <div className={isShared ? '' : 'hidden'}>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                访问密码
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-sm text-gray-500 dark:text-gray-400"
              >
                {showPassword ? '隐藏' : '显示'}
              </button>
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="设置访问密码（可选）"
              maxLength={20}
            />
          </div>
          
          {/* 分享链接 */}
          {isShared && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                分享链接
              </label>
              <div className="flex">
                <input
                  type="text"
                  value={shareLink}
                  readOnly
                  className="flex-1 px-4 py-2 rounded-l-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 dark:text-white"
                />
                <button
                  onClick={handleCopyLink}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-r-lg transition-colors whitespace-nowrap"
                >
                  <i className="fa-regular fa-copy mr-1"></i> 复制
                </button>
              </div>
            </div>
          )}
          
          {/* 提示信息 */}
          <div className="text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
            <p>注意：启用分享后，他人可以通过链接访问您的视频。</p>
            <p className="mt-1">设置密码后，观看者需要输入密码才能播放视频。</p>
          </div>
          
          {/* 操作按钮 */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              取消
            </button>
            <button
              onClick={handleSave}
              className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              保存设置
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShareSettings;