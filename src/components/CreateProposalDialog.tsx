import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useProposals } from '@/contexts/ProposalsContext';
import { useWallet } from '@/contexts/WalletContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from '@/hooks/use-toast';

interface CreateProposalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CreateProposalDialog = ({ open, onOpenChange }: CreateProposalDialogProps) => {
  const { addProposal } = useProposals();
  const { role } = useWallet();
  const { t } = useLanguage();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [endDate, setEndDate] = useState('');
  const [proposer, setProposer] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !description || !amount || !endDate || !proposer || !category) {
      toast({
        title: t('createProposal.missingInformation'),
        description: t('createProposal.fillAllFields'),
        variant: "destructive",
      });
      return;
    }

    addProposal({
      title,
      description,
      requestedAmount: `${amount} XLM`,
      endDate,
      status: 'active',
      proposer,
      category: category as any,
      tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag),
    });

    toast({
      title: t('createProposal.proposalCreated'),
      description: `${title} ${t('createProposal.proposalCreated')}`,
    });

    // Reset form
    setTitle('');
    setDescription('');
    setAmount('');
    setEndDate('');
    setProposer('');
    setCategory('');
    setTags('');
    onOpenChange(false);
  };

  if (role !== 'committee') {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl">{t('proposals.createNew')}</DialogTitle>
          <DialogDescription>
            Submit a new proposal for community voting
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Proposal Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Annual Tech Hackathon 2025"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('createProposal.describeProposal')}
              rows={4}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (XLM)</Label>
              <Input
                id="amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="10000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="endDate">Voting Deadline</Label>
              <Input
                id="endDate"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                placeholder={t('createProposal.endDatePlaceholder')}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="proposer">Proposer/Committee</Label>
            <Input
              id="proposer"
              value={proposer}
              onChange={(e) => setProposer(e.target.value)}
              placeholder={t('createProposal.proposerPlaceholder')}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category *</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder={t('createProposal.selectCategory')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="events">Events</SelectItem>
                <SelectItem value="sustainability">Sustainability</SelectItem>
                <SelectItem value="hackathons">Hackathons</SelectItem>
                <SelectItem value="club-activities">Club Activities</SelectItem>
                <SelectItem value="infrastructure">Infrastructure</SelectItem>
                <SelectItem value="academic">Academic</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tags">Tags (comma-separated)</Label>
            <Input
              id="tags"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="technology, competition, prizes"
            />
          </div>

          <Button type="submit" variant="gradient" className="w-full">
            Submit Proposal
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
