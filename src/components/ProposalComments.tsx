import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { useWallet } from '@/contexts/WalletContext';
import { useProposals, ProposalComment } from '@/contexts/ProposalsContext';
import { MessageCircle, Reply, Heart, Send, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { toast } from '@/hooks/use-toast';

interface ProposalCommentsProps {
  proposalId: string;
  comments: ProposalComment[];
  isCommittee?: boolean;
  compact?: boolean;
}

export const ProposalComments = ({ 
  proposalId, 
  comments, 
  isCommittee = false, 
  compact = false 
}: ProposalCommentsProps) => {
  const { t } = useLanguage();
  const { walletAddress, role } = useWallet();
  const { addComment, addReply, likeComment } = useProposals();
  
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    if (!walletAddress) {
      toast({
        title: t('proposals.walletNotConnected'),
        description: t('proposals.pleaseConnectWalletToComment'),
        variant: "destructive",
      });
      return;
    }

    addComment(proposalId, walletAddress.substring(0, 8) + '...', newComment);
    setNewComment('');
    
    toast({
      title: t('proposals.commentAdded'),
      description: t('proposals.yourCommentPosted'),
    });
  };

  const handleAddReply = (commentId: string) => {
    if (!replyText.trim()) return;
    if (!walletAddress) {
      toast({
        title: t('proposals.walletNotConnected'),
        description: t('proposals.pleaseConnectWalletToComment'),
        variant: "destructive",
      });
      return;
    }

    addReply(proposalId, commentId, walletAddress.substring(0, 8) + '...', replyText);
    setReplyText('');
    setReplyingTo(null);
    
    toast({
      title: t('committee.replyAdded'),
      description: t('committee.replyPosted'),
    });
  };

  const handleLikeComment = (commentId: string) => {
    likeComment(proposalId, commentId);
  };

  const renderComment = (comment: ProposalComment, isReply = false) => (
    <div key={comment.id} className={`${isReply ? 'ml-6 mt-2' : ''}`}>
      <div className="flex items-start gap-3">
        <Avatar className="h-8 w-8">
          <AvatarFallback className="text-xs">
            {comment.author.substring(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-sm">{comment.author}</span>
            <span className="text-xs text-muted-foreground">
              {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
            </span>
            {isCommittee && (
              <Badge variant="outline" className="text-xs">
                Committee
              </Badge>
            )}
          </div>
          <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
            {comment.content}
          </p>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleLikeComment(comment.id)}
              className="h-6 px-2 text-xs"
            >
              <Heart className="h-3 w-3 mr-1" />
              {comment.likes}
            </Button>
            {!isReply && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setReplyingTo(comment.id)}
                className="h-6 px-2 text-xs"
              >
                <Reply className="h-3 w-3 mr-1" />
                Reply
              </Button>
            )}
          </div>
          
          {/* Reply Form */}
          {replyingTo === comment.id && (
            <div className="mt-2 space-y-2">
              <Textarea
                placeholder={t('committee.replyPlaceholder')}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="min-h-[60px] text-sm"
              />
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => handleAddReply(comment.id)}
                  disabled={!replyText.trim()}
                >
                  <Send className="h-3 w-3 mr-1" />
                  {t('committee.addReply')}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setReplyingTo(null);
                    setReplyText('');
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Render Replies */}
      {comment.replies && comment.replies.length > 0 && (
        <div className="mt-2 space-y-2">
          {comment.replies.map((reply) => renderComment(reply, true))}
        </div>
      )}
    </div>
  );

  if (compact) {
    return (
      <div className="space-y-3">
        {comments.slice(0, 2).map((comment) => renderComment(comment))}
        {comments.length > 2 && (
          <p className="text-xs text-muted-foreground text-center">
            +{comments.length - 2} more comments
          </p>
        )}
      </div>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <MessageCircle className="h-5 w-5" />
          {t('committee.comments')} ({comments.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Comments List */}
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {comments.length > 0 ? (
            comments.map((comment) => renderComment(comment))
          ) : (
            <div className="text-center py-8">
              <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">{t('proposals.noCommentsYet')}</p>
            </div>
          )}
        </div>

        {/* Add Comment Form */}
        <div className="pt-4 border-t">
          <div className="space-y-2">
            <Textarea
              placeholder={t('proposals.addComment')}
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="min-h-[80px]"
            />
            <div className="flex justify-end">
              <Button
                onClick={handleAddComment}
                disabled={!newComment.trim()}
                size="sm"
              >
                <Send className="h-4 w-4 mr-2" />
                {t('proposals.post')}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};