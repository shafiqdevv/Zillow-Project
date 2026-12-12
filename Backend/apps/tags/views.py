
from rest_framework import generics

from .models import Tag, TaggedItem
from .serializers import TagSerializer, TaggedItemSerializer
from apps.properties.permissions import IsAdminOrReadOnly


class TagListCreateView(generics.ListCreateAPIView):
    queryset = Tag.objects.all()
    serializer_class = TagSerializer
    permission_classes = [IsAdminOrReadOnly]


class TagDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Tag.objects.all()
    serializer_class = TagSerializer
    permission_classes = [IsAdminOrReadOnly]


class TaggedItemListCreateView(generics.ListCreateAPIView):
    queryset = TaggedItem.objects.all()
    serializer_class = TaggedItemSerializer
    permission_classes = [IsAdminOrReadOnly]


class TaggedItemDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = TaggedItem.objects.all()
    serializer_class = TaggedItemSerializer
    permission_classes = [IsAdminOrReadOnly]
