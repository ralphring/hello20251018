import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

interface Video {
  id: string;
  title: string;
  description: string;
  uploadDate: string;
  thumbnailUrl: string;
  videoUrl: string;
  isShared: boolean;
  password: string | null;
}

const VideoPlayer: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [video, setVideo] = useState<Video | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isPasswordRequired, setIsPasswordRequired] = useState(false);
  const [password, setPassword] = useState('');
  const [isPasswordVerified, setIsPasswordVerified] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // 加载视频数据
  useEffect(() => {
    if (!id) {
      toast.error('视频ID不存在');
      navigate('/');
      return;
    }

    // 从本地存储获取视频数据
    const storedVideos = localStorage.getItem('videos');
    if (storedVideos) {
      const videos: Video[] = JSON.parse(storedVideos);
      const foundVideo = videos.find(v => v.id === id);
      
      if (!foundVideo || !foundVideo.isShared) {
        toast.error('视频不存在或未分享');
        navigate('/');
        return;
      }
      
      setVideo(foundVideo);
      
      // 检查是否需要密码
      if (foundVideo.password) {
        setIsPasswordRequired(true);
      } else {
        setIsPasswordVerified(true);
      }
    } else {
      toast.error('没有找到视频数据');
      navigate('/');
    }
    
    setIsLoading(false);
  }, [id, navigate]);

  // 验证密码
  const verifyPassword = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (video && password === video.password) {
      setIsPasswordVerified(true);
      setIsPasswordRequired(false);
      // 存储密码验证状态到会话存储，避免刷新页面后重新输入
      sessionStorage.setItem(`video_${id}_verified`, 'true');
    } else {
      toast.error('密码错误，请重试');
      setPassword('');
    }
  };

  // 防止视频下载的一些基本措施
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    toast.warning('右键菜单已禁用');
  };

  // 格式化日期显示
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  // 加载状态
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100 dark:bg-gray-900">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">加载视频中...</p>
      </div>
    );
  }

  // 密码验证
  if (isPasswordRequired) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
        <div className="w-full max-w-md rounded-xl bg-white dark:bg-gray-800 shadow-lg p-6">
          <h2 className="text-xl font-bold text-center mb-4">需要密码才能观看</h2>
          <form onSubmit={verifyPassword} className="space-y-4">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                请输入访问密码
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="输入密码"
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              验证密码
            </button>
          </form>
        </div>
      </div>
    );
  }

  // 视频播放界面
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-6 flex items-center">
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-1 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
        >
          <i className="fa-solid fa-arrow-left"></i>
          <span>返回</span>
        </button>
      </div>
      
      {video && (
        <div className="space-y-6">
          {/* 视频播放区域 */}
          <div className="relative rounded-xl overflow-hidden shadow-lg bg-black" onContextMenu={handleContextMenu}>
            {/* 在实际应用中，这里会是真实的视频播放器 */}
            {/* 在模拟环境中，我们使用一个视频占位符 */}
            <video
              ref={videoRef}
              controls
              className="w-full aspect-video"
              poster={video.thumbnailUrl}
            >
              {/* 注意：在模拟环境中，我们无法提供真实的视频文件 */}
              {/* 以下是一个占位符，实际应用中需要替换为真实的视频URL */}
              <source src={video.videoUrl} type="video/mp4" />
              您的浏览器不支持HTML5视频播放。
            </video>
            
            {/* 水印覆盖层，防止截屏和录屏的简单措施 */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-10">
              <div className="text-white text-8xl font-bold rotate-[-15deg]">视频分享平台</div>
            </div>
          </div>
          
          {/* 视频信息 */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <h1 className="text-2xl font-bold mb-2">{video.title}</h1>
            {video.description && (
              <p className="text-gray-600 dark:text-gray-300 mb-4">{video.description}</p>
            )}
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
              <div>
                <i className="fa-solid fa-calendar mr-1"></i>
                上传时间: {formatDate(video.uploadDate)}
              </div>
              <div>
                <i className="fa-solid fa-lock mr-1"></i>
                {video.password ? '已加密' : '公开访问'}
              </div>
            </div>
          </div>
          
          {/* 提示信息 */}
          <div className="bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 p-4 rounded-lg text-sm">
            <p className="flex items-start gap-2">
              <i className="fa-solid fa-circle-info mt-0.5"></i>
              <span>本视频仅供在线观看，禁止下载或传播。所有权利均受法律保护。</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoPlayer;