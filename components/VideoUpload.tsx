import React, { useState } from 'react';
import { Video } from '@/pages/Home';
import { toast } from 'sonner';

interface VideoUploadProps {
  onUpload: (video: Omit<Video, 'id' | 'uploadDate' | 'isShared' | 'password'>) => void;
}

const VideoUpload: React.FC<VideoUploadProps> = ({ onUpload }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  
  // 模拟视频上传处理
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      toast.error('请输入视频标题');
      return;
    }
    
    setIsUploading(true);
    
    // 模拟上传过程
    setTimeout(() => {
      // 在实际应用中，这里会处理真实的视频文件上传
      // 在模拟环境中，我们使用占位符URL
      const newVideo = {
        title,
        description,
        thumbnailUrl: `https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Video%20thumbnail%20with%20play%20button&sign=23332d359e0626f8e0a585137ea8075b`,
        videoUrl: `https://example.com/videos/${Date.now()}.mp4` // 模拟视频URL
      };
      
      onUpload(newVideo);
      
      // 重置表单
      setTitle('');
      setDescription('');
      setIsUploading(false);
      
    }, 1500);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-6">
      <h2 className="text-xl font-semibold mb-4">上传新视频</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            视频标题
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            placeholder="请输入视频标题"
            disabled={isUploading}
          />
        </div>
        
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            视频描述
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            placeholder="请输入视频描述（可选）"
            disabled={isUploading}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            视频文件
          </label>
          <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer">
            <input
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => {
                // 在实际应用中，这里会处理文件选择
                // 在模拟环境中，我们仅作提示
                if (e.target.files && e.target.files[0]) {
                  toast.info(`已选择文件: ${e.target.files[0].name}`);
                }
              }}
              disabled={isUploading}
            />
            <div className="flex flex-col items-center justify-center">
              <i className="fa-solid fa-cloud-arrow-up text-4xl text-gray-400 mb-3"></i>
              <p className="text-gray-500 dark:text-gray-400 mb-1">点击或拖拽视频文件到此处上传</p>
              <p className="text-xs text-gray-400 dark:text-gray-500">支持 MP4, WebM, MOV 格式</p>
            </div>
          </div>
        </div>
        
        <button
          type="submit"
          disabled={isUploading}
          className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium flex items-center justify-center gap-2"
        >
          {isUploading ? (
            <>
              <i className="fa-solid fa-circle-notch fa-spin"></i>
              上传中...
            </>
          ) : (
            <>
              <i className="fa-solid fa-plus"></i>
              上传视频
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default VideoUpload;