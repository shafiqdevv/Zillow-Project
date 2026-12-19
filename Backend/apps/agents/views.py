from django.db.models import Q
from rest_framework import generics
from rest_framework.permissions import IsAuthenticatedOrReadOnly

from .models import AgentProfile
from .serializers import AgentProfileSerializer
from .permissions import IsAgentOwnerOrAdmin, CanCreateAgentProfile


class AgentListCreateView(generics.ListCreateAPIView):
    serializer_class = AgentProfileSerializer

    def get_queryset(self):
        return AgentProfile.objects.filter(status="approved")

    def get_permissions(self):
        if self.request.method == "POST":
            return [CanCreateAgentProfile()]
        return [IsAuthenticatedOrReadOnly()]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class AgentDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = AgentProfileSerializer
    permission_classes = [IsAgentOwnerOrAdmin]

    def get_queryset(self):
        user = self.request.user

        if user.is_authenticated and user.is_staff:
            return AgentProfile.objects.all()

        return AgentProfile.objects.filter(
            Q(status="approved") | Q(user=user)
        )