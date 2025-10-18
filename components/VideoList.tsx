import React, { useState } from 'react';
import { Video } from '@/pages/Home';
import { Empty } from './Empty';
import ShareSettings from './ShareSettings';
import { toast } from 'sonner';

interface VideoListProps {
  videos: Video[];
  onDelete: (id: string) => void;
  onUpdate: (video: Video) => void;
  generateShareLink: (id: string) => string;
}

const VideoList: React.FC<VideoListProps> = ({ 
  videos, 
  onDelete, 
  onUpdate,
  generateShareLink
}) => {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [showShareSettings, setShowShareSettings] = useState(false);

  // 处理分享设置
  const handleShareClick = (video: Video) => {
    setSelectedVideo(video);
    setShowShareSettings(true);
  };

  // 复制分享链接
  const copyShareLink = (id: string) => {
    const link = generateShareLink(id);
    navigator.clipboard.writeText(link)
      .then(() => toast.success('链接已复制到剪贴板！'))
      .catch(() => toast.error('复制失败，请手动复制'));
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

  // 如果没有视频，显示空状态
  if (videos.length === 0) {
    return <Empty message="还没有上传任何视频，点击上方的上传按钮开始吧！" />;
  }

  return (
    <div className="space-y-4">
      {videos.map((video) => (
        <div 
          key={video.id} 
          className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transition-all hover:shadow-lg"
        >
          <div className="flex flex-col md:flex-row">
            {/* 视频缩略图 */}
            <div className="relative w-full md:w-1/4 aspect-video bg-gray-100 dark:bg-gray-700">
              <img 
                src={video.thumbnailUrl} 
                alt={video.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                <i className="fa-solid fa-play text-white text-2xl"></i>
              </div>
            </div>
            
            {/* 视频信息 */}
            <div className="p-5 w-full md:w-3/4">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                <div className="mb-4 md:mb-0">
                  <h3 className="text-lg font-semibold mb-1">{video.title}</h3>
                  {video.description && (
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">{video.description}</p>
                  )}
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    上传时间: {formatDate(video.uploadDate)}
                  </p>
                </div>
                
                {/* 操作按钮 */}
                <div className="flex gap-2">
                  <button
                    onClick={() => copyShareLink(video.id)}
                    disabled={!video.isShared}
                    className={`px-3 py-1.5 rounded-lg text-sm transition-colors flex items-center gap-1
                      ${video.isShared 
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-800/40' 
                        : 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400 cursor-not-allowed'}`}
                  >
                    <i className="fa-solid fa-link"></i>
                    复制链接
                  </button>
                  
                  <button
                    onClick={() => handleShareClick(video)}
                    className="px-3 py-1.5 bg-blue-100 hover:bg-blue-200 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-800/40 rounded-lg text-sm transition-colors flex items-center gap-1"
                  >
                    <i className="fa-solid fa-share-nodes"></i>
                    分享设置
                  </button>
                  
                  <button
                    onClick={() => onDelete(video.id)}
                    className="px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-700 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-800/40 rounded-lg text-sm transition-colors flex items-center gap-1"
                  >
                    <i className="fa-solid fa-trash"></i>
                    删除
                  </button>
                </div>
              </div>
              
              {/* 分享状态 */}
              {video.isShared && (
                <div className="mt-3 flex items-center gap-2 text-sm bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 p-2 rounded-lg">
                  <i className="fa-solid fa-check-circle"></i>
                  <span>视频已共享</span>
                  {video.password && <span className="bg-green-100 dark:bg-green-800/40 px-1.5 py-0.5 rounded text-xs">密码保护</span>}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
      
      {/* 分享设置模态框 */}
      {showShareSettings && selectedVideo && (
        <ShareSettings
          video={selectedVideo}
          onClose={() => setShowShareSettings(false)}
          onUpdate={onUpdate}
          generateShareLink={generateShareLink}
        />
      )}
    </div>
  );
};

export default VideoList;