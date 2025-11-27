export interface Meeting {
  id: string;
  title: string;
  date: string;
  participants: string[];
  location?: string;
	notes?: string;
}