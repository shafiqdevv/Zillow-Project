from rest_framework import generics
from .models import Tag, TaggedItem
from .serializers import TagSerializer, TaggedItemSerializer


class TagListCreateView(generics.ListCreateAPIView):
    queryset = Tag.objects.all()
    serializer_class = TagSerializer


class TagDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Tag.objects.all()
    serializer_class = TagSerializer


class TaggedItemListCreateView(generics.ListCreateAPIView):
    queryset = TaggedItem.objects.all()
    serializer_class = TaggedItemSerializer


class TaggedItemDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = TaggedItem.objects.all()
    serializer_class = TaggedItemSerializer