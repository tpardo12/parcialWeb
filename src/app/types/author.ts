type Organitation = {
  id: string;
  name: string;
  tipo: string;
};

type Prices = {
  id: string;
  premiationDate: string;
  name: string;
  description: string;
  organization: Organitation[];
};

type Editorial = {
  id: string;
  name: string;
};

type Books = {
  id: string;
  name: string;
  isbn: string;
  image: string;
  publishingDate: string;
  description: string;
  editorial: Editorial[];
};

type Authors = {
  description: string | undefined;
  id: string;
  name: string;
  image: string;
  birthDate: string;
  books: Books[];
  prizes: Prices[];
};
