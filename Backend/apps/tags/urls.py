from django.urls import path

from .views import (
    TagListCreateView,
    TagDetailView,
    TaggedItemListCreateView,
    TaggedItemDetailView,
)

urlpatterns = [
    # Tags
    path("", TagListCreateView.as_view(), name="tag-list-create"),
    path("<int:pk>/", TagDetailView.as_view(), name="tag-detail"),

    # Tagged properties
    path("properties/", TaggedItemListCreateView.as_view(), name="tagged-item-list-create"),
    path("properties/<int:pk>/", TaggedItemDetailView.as_view(), name="tagged-item-detail"),
]