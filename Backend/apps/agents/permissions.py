from rest_framework.permissions import BasePermission, SAFE_METHODS


class IsAgentOwnerOrAdmin(BasePermission):

    def has_object_permission(self, request, view, obj):

        if request.user.is_staff:
            return True

        if request.method in SAFE_METHODS:
            return True

        return obj.user == request.user


class CanCreateAgentProfile(BasePermission):

    def has_permission(self, request, view):

        if not request.user.is_authenticated:
            return False

        return not hasattr(request.user, "agent_profile")